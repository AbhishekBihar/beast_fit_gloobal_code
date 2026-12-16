import { NextResponse } from "next/server";
import {
  fetchRazorpayOrder,
  fetchRazorpayOrderPayments,
  fetchRazorpayRefund,
  getRazorpayWebhookSecret,
  verifyHmacSha256Signature,
} from "@/lib/razorpay";

interface RazorpayWebhookEntity {
  id?: string;
  order_id?: string;
  amount?: number;
  currency?: string;
  status?: string;
  email?: string;
  contact?: string;
  error_description?: string;
  notes?: Record<string, string>;
}

interface RazorpayWebhookPayload {
  event?: string;
  payload?: {
    payment?: {
      entity?: RazorpayWebhookEntity;
    };
    order?: {
      entity?: RazorpayWebhookEntity;
    };
    refund?: {
      entity?: {
        id?: string;
        payment_id?: string;
        amount?: number;
        currency?: string;
      };
    };
  };
}

const PAYMENT_EVENTS = new Set([
  "payment.captured",
  "order.paid",
  "payment.failed",
  "payment.authorized",
  "refund.processed",
  "refund.failed",
]);
const MAX_WEBHOOK_BYTES = 1_000_000;

async function readWebhookBody(request: Request): Promise<Buffer | null> {
  const reader = request.body?.getReader();
  if (!reader) return Buffer.alloc(0);

  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_WEBHOOK_BYTES) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  return Buffer.concat(chunks, size);
}

export async function POST(request: Request) {
  let webhookSecret: string;

  try {
    webhookSecret = getRazorpayWebhookSecret();
  } catch (error) {
    console.error("[razorpay:webhook] Configuration unavailable", {
      reason: error instanceof Error ? error.message : "unknown error",
    });
    return NextResponse.json({ error: "Webhook is not configured" }, { status: 500 });
  }

  const declaredLengthHeader = request.headers.get("content-length");
  const declaredLength = declaredLengthHeader === null ? null : Number(declaredLengthHeader);
  if (declaredLength !== null && (!Number.isSafeInteger(declaredLength) || declaredLength < 0 || declaredLength > MAX_WEBHOOK_BYTES)) {
    return NextResponse.json({ error: "Webhook payload too large" }, { status: 413 });
  }
  let rawBody: Buffer | null;
  try {
    rawBody = await readWebhookBody(request);
  } catch {
    return NextResponse.json({ error: "Unable to read webhook payload" }, { status: 400 });
  }
  if (!rawBody) {
    return NextResponse.json({ error: "Webhook payload too large" }, { status: 413 });
  }
  const signature = request.headers.get("x-razorpay-signature") ?? "";

  if (!verifyHmacSha256Signature(rawBody, signature, webhookSecret)) {
    return NextResponse.json(
      { error: "Invalid webhook signature" },
      { status: 400 }
    );
  }

  let body: RazorpayWebhookPayload;

  try {
    body = JSON.parse(rawBody.toString("utf8")) as RazorpayWebhookPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid webhook JSON payload" },
      { status: 400 }
    );
  }

  const event = typeof body.event === "string" ? body.event : "";
  const paymentEntity = body.payload?.payment?.entity;
  const orderEntity = body.payload?.order?.entity;
  if (!event) {
    return NextResponse.json({ error: "Missing event type" }, { status: 400 });
  }

  if (!PAYMENT_EVENTS.has(event)) {
    return NextResponse.json({ received: true, ignored: true });
  }

  const eventId = request.headers.get("x-razorpay-event-id")?.trim();
  if (!eventId) {
    return NextResponse.json({ error: "Missing event ID" }, { status: 400 });
  }

  if (event === "refund.processed" || event === "refund.failed") {
    const refundEntity = body.payload?.refund?.entity;
    const refundId = refundEntity?.id;
    const paymentId = refundEntity?.payment_id;
    if (
      typeof refundId !== "string" || !/^rfnd_[A-Za-z0-9]+$/.test(refundId) ||
      typeof paymentId !== "string" || !/^pay_[A-Za-z0-9]+$/.test(paymentId)
    ) {
      return NextResponse.json({ error: "Invalid refund event" }, { status: 400 });
    }

    try {
      const refund = await fetchRazorpayRefund(refundId);
      if (refund.id !== refundId || refund.payment_id !== paymentId) {
        return NextResponse.json({ error: "Refund event could not be reconciled" }, { status: 503 });
      }
      return NextResponse.json({ received: true, checked: true });
    } catch (error) {
      console.error("[razorpay:webhook] Refund lookup failed", {
        eventId,
        event,
        reason: error instanceof Error ? error.message : "unknown error",
      });
      return NextResponse.json({ error: "Temporary refund lookup failure" }, { status: 503 });
    }
  }

  const paymentId = paymentEntity?.id;
  const orderId = paymentEntity?.order_id ?? orderEntity?.id;
  if (typeof orderId !== "string" || !/^order_[A-Za-z0-9]+$/.test(orderId)) {
    return NextResponse.json({ error: "Invalid payment event" }, { status: 400 });
  }

  try {
    // The signed event is only a notification. Fetch current gateway state to
    // avoid trusting stale or out-of-order event contents. This app has no
    // durable payment store, so this endpoint deliberately performs no fulfilment.
    const [order, payments] = await Promise.all([
      fetchRazorpayOrder(orderId),
      fetchRazorpayOrderPayments(orderId),
    ]);
    if (order.id !== orderId || (paymentId && !payments.items.some((item) =>
      item.id === paymentId && item.order_id === orderId
    ))) {
      return NextResponse.json({ error: "Payment event could not be reconciled" }, { status: 503 });
    }
    return NextResponse.json({ received: true, checked: true });
  } catch (error) {
    console.error("[razorpay:webhook] Authoritative lookup failed", {
      eventId,
      event,
      reason: error instanceof Error ? error.message : "unknown error",
    });
    return NextResponse.json({ error: "Temporary payment lookup failure" }, { status: 503 });
  }
}

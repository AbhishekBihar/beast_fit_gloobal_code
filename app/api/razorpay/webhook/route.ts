import { NextResponse } from "next/server";
import {
  fetchRazorpayOrder,
  fetchRazorpayOrderPayments,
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
  };
}

const PAYMENT_EVENTS = new Set([
  "payment.captured",
  "order.paid",
  "payment.failed",
  "payment.authorized",
  "payment.refunded",
]);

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

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > 1_000_000) {
    return NextResponse.json({ error: "Webhook payload too large" }, { status: 413 });
  }
  const rawBody = Buffer.from(await request.arrayBuffer());
  if (rawBody.byteLength > 1_000_000) {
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
  const paymentId = paymentEntity?.id;
  const orderId = paymentEntity?.order_id ?? orderEntity?.id;
  if (!eventId || typeof orderId !== "string" || !/^order_[A-Za-z0-9]+$/.test(orderId)) {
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

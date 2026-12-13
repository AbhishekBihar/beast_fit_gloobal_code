import { NextResponse } from "next/server";
import { getMembershipPlanBySlug } from "@/components/membership/memberships";
import {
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

const HANDLED_EVENTS = new Set([
  "payment.captured",
  "order.paid",
  "payment.failed",
]);

export async function POST(request: Request) {
  let webhookSecret: string;

  try {
    webhookSecret = getRazorpayWebhookSecret();
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Razorpay webhook secret is not configured";
    return NextResponse.json({ error: message }, { status: 500 });
  }

  const rawBody = await request.text();
  const signature = request.headers.get("x-razorpay-signature") ?? "";

  if (!verifyHmacSha256Signature(rawBody, signature, webhookSecret)) {
    return NextResponse.json(
      { error: "Invalid webhook signature" },
      { status: 400 }
    );
  }

  let body: RazorpayWebhookPayload;

  try {
    body = JSON.parse(rawBody) as RazorpayWebhookPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid webhook JSON payload" },
      { status: 400 }
    );
  }

  const event = typeof body.event === "string" ? body.event : "";
  const paymentEntity = body.payload?.payment?.entity;
  const orderEntity = body.payload?.order?.entity;
  const notes = paymentEntity?.notes ?? orderEntity?.notes;
  const planSlug = notes?.planSlug ?? "";
  const matchedPlan = planSlug ? getMembershipPlanBySlug(planSlug) : undefined;
  const eventId = request.headers.get("x-razorpay-event-id") ?? undefined;

  if (event === "payment.captured" || event === "order.paid") {
    console.info("[razorpay:webhook]", {
      event,
      eventId,
      paymentId: paymentEntity?.id,
      orderId: paymentEntity?.order_id ?? orderEntity?.id,
      amount: paymentEntity?.amount ?? orderEntity?.amount,
      currency: paymentEntity?.currency ?? orderEntity?.currency,
      planSlug: matchedPlan?.slug ?? planSlug,
      planName: matchedPlan?.name ?? notes?.planName,
      status: paymentEntity?.status ?? orderEntity?.status,
    });
  } else if (event === "payment.failed") {
    console.warn("[razorpay:webhook]", {
      event,
      eventId,
      paymentId: paymentEntity?.id,
      orderId: paymentEntity?.order_id,
      planSlug: matchedPlan?.slug ?? planSlug,
      reason: paymentEntity?.error_description,
    });
  }

  return NextResponse.json({
    received: true,
    event,
    handled: HANDLED_EVENTS.has(event),
  });
}

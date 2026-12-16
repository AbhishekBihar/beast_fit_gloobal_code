import { NextResponse } from "next/server";
import { getMembershipPlanBySlug } from "@/components/membership/memberships";
import {
  fetchRazorpayOrder,
  fetchRazorpayOrderPayments,
  getRazorpayCredentials,
  verifyHmacSha256Signature,
} from "@/lib/razorpay";

interface VerifyPaymentRequestBody {
  razorpay_order_id?: unknown;
  razorpay_payment_id?: unknown;
  razorpay_signature?: unknown;
  planSlug?: unknown;
}

export async function POST(request: Request) {
  let body: VerifyPaymentRequestBody;

  try {
    body = (await request.json()) as VerifyPaymentRequestBody;
  } catch {
    return NextResponse.json(
      { verified: false, error: "Invalid request payload" },
      { status: 400 }
    );
  }

  const orderId =
    typeof body.razorpay_order_id === "string"
      ? body.razorpay_order_id.trim()
      : "";
  const paymentId =
    typeof body.razorpay_payment_id === "string"
      ? body.razorpay_payment_id.trim()
      : "";
  const signature =
    typeof body.razorpay_signature === "string"
      ? body.razorpay_signature.trim()
      : "";
  if (!orderId || !paymentId || !signature) {
    return NextResponse.json(
      { verified: false, error: "Missing required payment verification fields" },
      { status: 400 }
    );
  }

  try {
    const { keySecret } = getRazorpayCredentials();
    const isValid = verifyHmacSha256Signature(
      `${orderId}|${paymentId}`,
      signature,
      keySecret
    );

    if (!isValid) {
      return NextResponse.json(
        { verified: false, error: "Invalid payment signature" },
        { status: 400 }
      );
    }

    // A valid checkout signature authenticates the callback pair. The order and
    // payment are still fetched from Razorpay before reporting a paid state.
    const [order, payments] = await Promise.all([
      fetchRazorpayOrder(orderId),
      fetchRazorpayOrderPayments(orderId),
    ]);
    const planSlug = order.notes?.planSlug;
    const plan = typeof planSlug === "string"
      ? getMembershipPlanBySlug(planSlug)
      : undefined;
    const payment = payments.items.find((item) => item.id === paymentId);

    if (!plan || order.id !== orderId || order.amount !== plan.amountInPaise ||
      order.currency !== "INR" || !payment || payment.order_id !== orderId ||
      payment.amount !== order.amount || payment.currency !== order.currency) {
      return NextResponse.json(
        { verified: false, status: "pending", error: "Payment is being checked. Please refresh shortly." },
        { status: 202 }
      );
    }

    if (payment.status !== "captured" || payment.captured !== true) {
      return NextResponse.json({
        verified: false,
        status: payment.status === "failed" ? "failed" : "pending",
        orderId,
        paymentId,
      }, { status: 202 });
    }

    return NextResponse.json({
      verified: true,
      status: "success",
      orderId,
      paymentId,
      amount: payment.amount,
      currency: payment.currency,
      method: payment.method ?? null,
      plan: {
        id: plan.id,
        slug: plan.slug,
        name: plan.name,
        price: plan.price,
        billingCycle: plan.billingCycle,
      },
    });
  } catch (error) {
    console.error("[razorpay:verify] Status verification failed", {
      orderId,
      paymentId,
      reason: error instanceof Error ? error.message : "unknown error",
    });
    return NextResponse.json(
      { verified: false, status: "pending", error: "Payment status is temporarily unavailable. Please check again." },
      { status: 503 }
    );
  }
}

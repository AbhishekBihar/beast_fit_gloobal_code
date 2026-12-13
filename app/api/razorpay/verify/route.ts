import { NextResponse } from "next/server";
import { getMembershipPlanBySlug } from "@/components/membership/memberships";
import {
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
  const planSlug =
    typeof body.planSlug === "string" ? body.planSlug.trim() : "";

  if (!orderId || !paymentId || !signature || !planSlug) {
    return NextResponse.json(
      { verified: false, error: "Missing required payment verification fields" },
      { status: 400 }
    );
  }

  const plan = getMembershipPlanBySlug(planSlug);

  if (!plan) {
    return NextResponse.json(
      { verified: false, error: "Invalid membership plan" },
      { status: 404 }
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

    return NextResponse.json({
      verified: true,
      orderId,
      paymentId,
      plan: {
        id: plan.id,
        slug: plan.slug,
        name: plan.name,
        price: plan.price,
        billingCycle: plan.billingCycle,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to verify payment signature";
    return NextResponse.json(
      { verified: false, error: message },
      { status: 500 }
    );
  }
}

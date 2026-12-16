import { NextResponse } from "next/server";
import { getMembershipPlanBySlug } from "@/components/membership/memberships";
import {
  fetchRazorpayOrder,
  fetchRazorpayOrderPayments,
  getRazorpayCredentials,
} from "@/lib/razorpay";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const orderId = url.searchParams.get("orderId")?.trim() ?? "";

  if (!/^order_[A-Za-z0-9]+$/.test(orderId)) {
    return NextResponse.json({ error: "Invalid order reference" }, { status: 400 });
  }

  try {
    const [order, payments] = await Promise.all([
      fetchRazorpayOrder(orderId),
      fetchRazorpayOrderPayments(orderId),
    ]);
    const plan = getMembershipPlanBySlug(order.notes?.planSlug ?? "");

    if (!plan || order.id !== orderId || order.currency !== "INR" ||
      order.amount !== plan.amountInPaise) {
      return NextResponse.json({ error: "Payment reference not found" }, { status: 404 });
    }

    const matched = payments.items.filter((payment) =>
      payment.order_id === orderId && payment.amount === order.amount &&
      payment.currency === order.currency
    );
    const captured = matched.find((payment) =>
      (payment.status === "captured" || payment.status === "refunded") &&
      payment.captured === true
    );
    const latest = [...matched].sort((a, b) => (b.created_at ?? 0) - (a.created_at ?? 0))[0];
    const fullyRefunded = captured &&
      (captured.status === "refunded" || captured.refund_status === "full" ||
        (captured.amount_refunded ?? 0) >= captured.amount);
    const status = fullyRefunded
      ? "refunded"
      : captured
        ? "success"
        : latest?.status === "failed" && matched.every((payment) => payment.status === "failed")
          ? "failed"
          : "pending";

    const keyId = getRazorpayCredentials().keyId;
    return NextResponse.json({
      status,
      mode: keyId.startsWith("rzp_test_") ? "test" : "live",
      orderId,
      paymentId: captured?.id ?? latest?.id ?? null,
      amount: captured?.amount ?? order.amount,
      currency: order.currency,
      method: captured?.method ?? latest?.method ?? null,
      refundedAmount: captured?.amount_refunded ?? 0,
      keyId,
      plan: { name: plan.name, slug: plan.slug, billingCycle: plan.billingCycle },
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[razorpay:status] Gateway lookup failed", {
      orderId,
      reason: error instanceof Error ? error.message : "unknown error",
    });
    return NextResponse.json(
      { error: "Payment status is temporarily unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}

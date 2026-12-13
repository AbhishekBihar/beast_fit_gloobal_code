import { NextResponse } from "next/server";
import { getMembershipPlanBySlug } from "@/components/membership/memberships";
import { createRazorpayOrder, getRazorpayCredentials } from "@/lib/razorpay";

interface CreateOrderRequestBody {
  slug?: unknown;
  customer?: {
    name?: unknown;
    email?: unknown;
    phone?: unknown;
  };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: CreateOrderRequestBody;

  try {
    body = (await request.json()) as CreateOrderRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 }
    );
  }

  const slug = typeof body.slug === "string" ? body.slug.trim() : "";
  const plan = getMembershipPlanBySlug(slug);

  if (!plan) {
    return NextResponse.json(
      { error: "Selected membership plan was not found" },
      { status: 404 }
    );
  }

  const customerName =
    typeof body.customer?.name === "string" ? body.customer.name.trim() : "";
  const customerEmail =
    typeof body.customer?.email === "string" ? body.customer.email.trim() : "";
  const customerPhoneRaw =
    typeof body.customer?.phone === "string" ? body.customer.phone.trim() : "";
  const customerPhoneDigits = customerPhoneRaw.replace(/[\s\-+()]/g, "");

  if (customerName.length < 2) {
    return NextResponse.json(
      { error: "Please enter a valid full name" },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(customerEmail)) {
    return NextResponse.json(
      { error: "Please enter a valid email address" },
      { status: 400 }
    );
  }

  if (!/^\d{10,15}$/.test(customerPhoneDigits)) {
    return NextResponse.json(
      { error: "Please enter a valid phone number" },
      { status: 400 }
    );
  }

  try {
    const { keyId } = getRazorpayCredentials();
    const receipt = `bfg_${plan.id.slice(0, 14)}_${Date.now().toString(36)}`;

    const order = await createRazorpayOrder({
      amount: plan.amountInPaise,
      currency: "INR",
      receipt,
      notes: {
        planId: plan.id,
        planSlug: plan.slug,
        planName: plan.name,
        customerName,
        customerEmail,
        customerPhone: customerPhoneRaw,
      },
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId,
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
      error instanceof Error ? error.message : "Unable to create payment order";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

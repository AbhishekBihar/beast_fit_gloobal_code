import { NextResponse } from "next/server";
import { getMembershipPlanBySlug } from "@/components/membership/memberships";
import {
  createRazorpayOrder,
  fetchRazorpayOrdersByReceipt,
  getRazorpayCredentials,
  type RazorpayOrderResponse,
} from "@/lib/razorpay";

interface CreateOrderRequestBody {
  slug?: unknown;
  clientRequestId?: unknown;
  customer?: {
    name?: unknown;
    email?: unknown;
    phone?: unknown;
  };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REQUEST_ID_REGEX = /^[a-f0-9]{32}$/i;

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
  const clientRequestId = typeof body.clientRequestId === "string"
    ? body.clientRequestId.trim().toLowerCase()
    : "";
  const plan = getMembershipPlanBySlug(slug);

  if (!plan) {
    return NextResponse.json(
      { error: "Selected membership plan was not found" },
      { status: 404 }
    );
  }

  if (!REQUEST_ID_REGEX.test(clientRequestId)) {
    return NextResponse.json({ error: "Invalid checkout reference" }, { status: 400 });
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
    // Razorpay enforces receipt uniqueness. Reusing this browser-generated
    // request ID lets an ambiguous network retry recover the same order.
    const receipt = `bfg_${clientRequestId}`;
    const findExistingOrder = async (): Promise<RazorpayOrderResponse | undefined> => {
      const collection = await fetchRazorpayOrdersByReceipt(receipt);
      const existing = collection.items.find((item) => item.receipt === receipt);
      if (!existing) return undefined;
      if (existing.notes?.planSlug !== plan.slug ||
        existing.amount !== plan.amountInPaise || existing.currency !== "INR") {
        throw new Error("Checkout reference conflicts with the requested plan");
      }
      return existing;
    };

    let order: RazorpayOrderResponse;
    try {
      // Keep the normal payment path identical to the existing integration.
      order = await createRazorpayOrder({
        amount: plan.amountInPaise,
        currency: "INR",
        receipt,
        notes: {
          planId: plan.id,
          planSlug: plan.slug,
          planName: plan.name,
        },
      });
    } catch (createError) {
      // Only use the receipt lookup for an ambiguous/duplicate POST outcome.
      // If lookup also fails, preserve the original create-order error.
      try {
        const existing = await findExistingOrder();
        if (!existing) throw createError;
        order = existing;
      } catch {
        throw createError;
      }
    }

    if (order.amount !== plan.amountInPaise || order.currency !== "INR" ||
      order.notes?.planSlug !== plan.slug) {
      return NextResponse.json({ error: "Unable to confirm checkout order" }, { status: 409 });
    }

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
    const credentialsRejected = error instanceof Error &&
      /authentication failed|invalid api key/i.test(error.message);
    console.error("[razorpay:create-order] Gateway request failed", {
      reason: error instanceof Error ? error.message : "unknown error",
      planSlug: plan.slug,
    });
    return NextResponse.json(
      {
        error: credentialsRejected
          ? "Razorpay rejected the configured credentials. Check that the Key ID and Key Secret are a matching pair from the same test or live mode, then restart the server."
          : "Unable to confirm checkout setup. Please try again shortly.",
      },
      { status: credentialsRejected ? 503 : 502 }
    );
  }
}

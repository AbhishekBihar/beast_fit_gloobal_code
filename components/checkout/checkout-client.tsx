"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
} from "@hugeicons/core-free-icons";
import type { MembershipPlan } from "@/components/membership/memberships";

interface RazorpaySuccessResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayFailureResponse {
  error?: {
    description?: string;
    reason?: string;
  };
}

interface RazorpayCheckoutOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  notes: Record<string, string>;
  theme: {
    color: string;
  };
  handler: (response: RazorpaySuccessResponse) => void | Promise<void>;
  modal: {
    ondismiss: () => void;
  };
}

interface RazorpayInstance {
  open: () => void;
  on: (
    event: "payment.failed",
    handler: (response: RazorpayFailureResponse) => void
  ) => void;
}

interface RazorpayConstructor {
  new (options: RazorpayCheckoutOptions): RazorpayInstance;
}

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

interface CreateOrderApiResponse {
  orderId?: string;
  amount?: number;
  currency?: string;
  keyId?: string;
  error?: string;
}

interface ExistingOrderStatus {
  status: "success" | "failed" | "pending";
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
}

interface VerifiedPaymentState {
  orderId: string;
  paymentId: string;
}

const RAZORPAY_CHECKOUT_SCRIPT = "https://checkout.razorpay.com/v1/checkout.js";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let razorpayLoadPromise: Promise<boolean> | null = null;

function ensureRazorpayLoaded(): Promise<boolean> {
  if (typeof window === "undefined") {
    return Promise.resolve(false);
  }

  if (window.Razorpay) {
    return Promise.resolve(true);
  }

  if (razorpayLoadPromise) return razorpayLoadPromise;

  const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${RAZORPAY_CHECKOUT_SCRIPT}"]`
  );

  if (existingScript?.dataset.loadState === "error") existingScript.remove();
  const script = existingScript?.isConnected
    ? existingScript
    : document.createElement("script");

  razorpayLoadPromise = new Promise((resolve) => {
    let settled = false;
    function finish(loaded: boolean) {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeoutId);
      if (!loaded) {
        script.dataset.loadState = "error";
        script.remove();
        razorpayLoadPromise = null;
      } else {
        script.dataset.loadState = "loaded";
      }
      resolve(loaded);
    }
    const timeoutId = window.setTimeout(() => finish(Boolean(window.Razorpay)), 15_000);

    script.addEventListener("load", () => finish(Boolean(window.Razorpay)), { once: true });
    script.addEventListener("error", () => finish(false), { once: true });

    if (!script.isConnected) {
      script.src = RAZORPAY_CHECKOUT_SCRIPT;
      script.async = true;
      document.body.appendChild(script);
    }
  });

  return razorpayLoadPromise;
}

export default function CheckoutPaymentCard({
  plan,
}: {
  plan: MembershipPlan;
}) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [verifiedPayment] = useState<VerifiedPaymentState | null>(null);

  async function handlePaymentSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const phoneDigits = trimmedPhone.replace(/[\s\-+()]/g, "");

    if (trimmedName.length < 2) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!/^\d{10,15}$/.test(phoneDigits)) {
      setErrorMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    setIsSubmitting(true);

    try {
      const scriptReady = await ensureRazorpayLoaded();
      if (!scriptReady || !window.Razorpay) {
        setErrorMessage(
          "Unable to load Razorpay checkout. Please check your connection and try again."
        );
        setIsSubmitting(false);
        return;
      }

      const previousOrderKey = `bfg-payment-order:${plan.slug}`;
      const unknownAttemptKey = `bfg-payment-unknown:${plan.slug}`;
      let clientRequestId = window.localStorage.getItem(unknownAttemptKey) ?? "";
      if (!/^[a-f0-9]{32}$/i.test(clientRequestId)) {
        // Also migrates the legacy "1" lock left by the previous checkout code.
        clientRequestId = window.crypto.randomUUID().replaceAll("-", "").toLowerCase();
        window.localStorage.setItem(unknownAttemptKey, clientRequestId);
      }
      const previousOrderId = window.localStorage.getItem(previousOrderKey);
      let orderData: CreateOrderApiResponse;

      if (previousOrderId) {
        const statusResponse = await fetch(
          `/api/razorpay/status?orderId=${encodeURIComponent(previousOrderId)}`,
          { cache: "no-store", signal: AbortSignal.timeout(10_000) }
        );
        if (statusResponse.ok) {
          const previous = (await statusResponse.json()) as ExistingOrderStatus;
          if (previous.status === "success") {
            router.push(`/payment/result?orderId=${encodeURIComponent(previous.orderId)}`);
            return;
          }
          if (previous.status === "pending") {
            orderData = {
              orderId: previous.orderId,
              amount: previous.amount,
              currency: previous.currency,
              keyId: previous.keyId,
            };
          } else {
            orderData = {};
          }
        } else {
          // A failed lookup leaves the outcome unknown. Never create a second order.
          router.push(`/payment/result?orderId=${encodeURIComponent(previousOrderId)}`);
          return;
        }
      } else {
        orderData = {};
      }

      if (!orderData.orderId) {
      const orderResponse = await fetch("/api/razorpay/create-order", {
        method: "POST",
        signal: AbortSignal.timeout(10_000),
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          slug: plan.slug,
          clientRequestId,
          customer: {
            name: trimmedName,
            email: trimmedEmail,
            phone: trimmedPhone,
          },
        }),
      });

      orderData = (await orderResponse.json()) as CreateOrderApiResponse;

      if (
        !orderResponse.ok ||
        !orderData.orderId ||
        !orderData.keyId ||
        !orderData.amount ||
        !orderData.currency
      ) {
        setErrorMessage(
          orderData.error ?? "Unable to start payment. Please try again."
        );
        setIsSubmitting(false);
        return;
      }
      window.localStorage.removeItem(unknownAttemptKey);
      }

      if (!orderData.orderId || !orderData.keyId || !orderData.amount || !orderData.currency) {
        setErrorMessage("Unable to start payment. Please try again shortly.");
        setIsSubmitting(false);
        return;
      }
      window.localStorage.setItem(previousOrderKey, orderData.orderId);

      const razorpay = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Beast Fit Global",
        description: `${plan.name} (${plan.billingCycle})`,
        order_id: orderData.orderId,
        prefill: {
          name: trimmedName,
          email: trimmedEmail,
          contact: trimmedPhone,
        },
        notes: {
          planSlug: plan.slug,
          planName: plan.name,
        },
        theme: {
          color: "#743D1D",
        },
        handler: async (paymentResponse) => {
          try {
            const verifyResponse = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                ...paymentResponse,
                planSlug: plan.slug,
              }),
              signal: AbortSignal.timeout(10_000),
            });

            if (verifyResponse.status === 400) {
              // The result page performs its own authenticated gateway lookup.
              console.warn("[checkout] Callback signature rejected; checking gateway status");
            }

            router.push(`/payment/result?orderId=${encodeURIComponent(paymentResponse.razorpay_order_id)}`);
          } catch {
            router.push(`/payment/result?orderId=${encodeURIComponent(paymentResponse.razorpay_order_id)}`);
          }
        },
        modal: {
          ondismiss: () => {
            router.push(`/payment/result?orderId=${encodeURIComponent(orderData.orderId!)}`);
          },
        },
      });

      razorpay.on("payment.failed", () => {
        const orderId = window.localStorage.getItem(previousOrderKey);
        if (orderId) router.push(`/payment/result?orderId=${encodeURIComponent(orderId)}`);
        else {
          setErrorMessage("Payment failed. Please try again.");
          setIsSubmitting(false);
        }
      });

      razorpay.open();
    } catch {
      setErrorMessage("Something went wrong while initiating checkout.");
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <div className="relative overflow-hidden rounded-3xl border border-[#D8BFA8] bg-[#FAF1E8] p-6 shadow-[0_18px_50px_-24px_rgba(78,42,18,0.35)] md:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-[#E8C9A3]/60 blur-3xl" />

        <div className="relative">
          {verifiedPayment ? (
            <div className="space-y-5">
              <div className="inline-flex size-12 items-center justify-center rounded-full bg-[#2E7D32]/15 text-[#2E7D32]">
                <HugeiconsIcon icon={CheckmarkCircle02Icon} size={28} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2E7D32]">
                  Payment Successful
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-[#2C1D13]">
                  Welcome to {plan.name}
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#765C49]">
                  Your membership payment has been verified. Save your payment
                  reference below for your records.
                </p>
              </div>

              <div className="space-y-2.5 rounded-2xl border border-[#D8BFA8] bg-white/75 p-4 text-sm text-[#472D1B]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#876C57]">Plan</span>
                  <span className="font-semibold text-[#2C1D13]">
                    {plan.name}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#876C57]">Amount Paid</span>
                  <span className="font-semibold text-[#2C1D13]">
                    {plan.price} {plan.billingCycle}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#876C57]">Payment ID</span>
                  <span className="break-all font-mono text-xs font-semibold text-[#2C1D13]">
                    {verifiedPayment.paymentId}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#876C57]">Order ID</span>
                  <span className="break-all font-mono text-xs font-semibold text-[#2C1D13]">
                    {verifiedPayment.orderId}
                  </span>
                </div>
              </div>

              <Link
                href="/membership"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-b from-[#9C582C] to-[#743D1D] px-5 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:brightness-110"
              >
                Back to Membership Plans
              </Link>
            </div>
          ) : (
            <>
              {plan.badge && (
                <span className="inline-flex rounded-full bg-[#C58A55] px-4 py-1.5 text-xs font-bold tracking-wider text-white">
                  {plan.badge}
                </span>
              )}

              <h2 className="mt-4 text-xl font-bold">Membership summary</h2>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-serif text-4xl font-bold text-[#743D1D] md:text-5xl">
                  {plan.price}
                </span>

                <span className="text-sm text-[#876C57]">
                  {plan.billingCycle}
                </span>
              </div>

              <div className="my-5 border-t border-[#D8BFA8]" />

              <form onSubmit={handlePaymentSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#765C49]"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-[#D8BFA8] bg-white px-4 py-3 text-sm text-[#2C1D13] outline-none transition-colors placeholder:text-[#9D8470] focus:border-[#743D1D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#765C49]"
                  >
                    Email Address
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#D8BFA8] bg-white px-4 py-3 text-sm text-[#2C1D13] outline-none transition-colors placeholder:text-[#9D8470] focus:border-[#743D1D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#765C49]"
                  >
                    Phone Number
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="+91 9876543210"
                    className="w-full rounded-xl border border-[#D8BFA8] bg-white px-4 py-3 text-sm text-[#2C1D13] outline-none transition-colors placeholder:text-[#9D8470] focus:border-[#743D1D]"
                  />
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    className="rounded-xl border border-[#C62828]/30 bg-[#C62828]/10 px-4 py-2.5 text-xs font-medium text-[#8E1C1C]"
                  >
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-b from-[#9C582C] to-[#743D1D] px-5 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>
                    {isSubmitting
                      ? "Opening Razorpay..."
                      : `Pay ${plan.price} Now`}
                  </span>

                  {!isSubmitting && (
                    <HugeiconsIcon icon={ArrowRight01Icon} size={19} />
                  )}
                </button>
              </form>

              <p className="mt-4 text-center text-xs text-[#876C57]">
                Secured by Razorpay. UPI, Cards, NetBanking &amp; Wallets
                supported.
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
}

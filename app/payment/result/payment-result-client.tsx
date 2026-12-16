"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

interface PaymentStatus {
  status: "success" | "failed" | "pending" | "refunded";
  mode?: "test" | "live";
  orderId: string;
  paymentId: string | null;
  amount: number;
  currency: string;
  method: string | null;
  refundedAmount?: number;
  plan: { name: string; slug: string; billingCycle: string };
}

function formatAmount(amount: number, currency: string) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount / 100);
}

function StatusMark({ status }: { status: PaymentStatus["status"] | "error" }) {
  if (status === "pending") {
    return <span className="size-7 animate-spin rounded-full border-[3px] border-[#E4CDB9] border-t-[#A95E2B]" aria-hidden="true" />;
  }

  const failed = status === "failed" || status === "error";
  return (
    <span className={`grid size-14 place-items-center rounded-full ${failed ? "bg-[#FCE8E5] text-[#A33228]" : status === "refunded" ? "bg-[#EDE8F7] text-[#674A91]" : "bg-[#E5F2E8] text-[#287344]"}`} aria-hidden="true">
      {failed ? (
        <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m7 7 10 10M17 7 7 17" /></svg>
      ) : status === "refunded" ? (
        <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5M12 7v5l3 2" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6" /></svg>
      )}
    </span>
  );
}

export default function PaymentResultClient({ orderId }: { orderId: string }) {
  const [result, setResult] = useState<PaymentStatus | null>(null);
  const [message, setMessage] = useState("");
  const [messageOrderId, setMessageOrderId] = useState("");
  const [checking, setChecking] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const currentResult = result?.orderId === orderId ? result : null;
  const currentMessage = messageOrderId === orderId ? message : "";

  const refreshStatus = useCallback(async () => {
    if (!orderId) {
      setMessageOrderId(orderId);
      setMessage("This page is missing its payment reference. Return to checkout or contact support.");
      return;
    }
    setMessageOrderId(orderId);
    setTimedOut(false);
    setChecking(true);
    try {
      const response = await fetch(`/api/razorpay/status?orderId=${encodeURIComponent(orderId)}`, { cache: "no-store" });
      if (!response.ok) throw new Error("Status check unavailable");
      setResult((await response.json()) as PaymentStatus);
      setMessage("");
    } catch {
      setMessage("We could not reach the payment service. Your payment may still be processing; check again shortly.");
    } finally {
      setChecking(false);
    }
  }, [orderId]);

  useEffect(() => {
    if (currentResult?.status === "success" || currentResult?.status === "failed" || currentResult?.status === "refunded") return;
    let active = true;
    let attempts = 0;
    const timers: number[] = [];
    const check = async () => {
      attempts += 1;
      if (!active) return;
      await refreshStatus();
      if (!active) return;
      if (attempts < 24) timers.push(window.setTimeout(check, 5000));
      else setTimedOut(true);
    };
    void check();
    return () => {
      active = false;
      timers.forEach(window.clearTimeout);
    };
  }, [refreshStatus, currentResult?.status]);

  // A completed order must not trap a later, intentional purchase of this plan.
  // Only remove the saved ID when it still points at this exact order.
  useEffect(() => {
    if (currentResult?.status !== "success") return;
    const key = `bfg-payment-order:${currentResult.plan.slug}`;
    if (window.localStorage.getItem(key) === currentResult.orderId) window.localStorage.removeItem(key);
  }, [currentResult]);

  const success = currentResult?.status === "success";
  const failed = currentResult?.status === "failed";
  const refunded = currentResult?.status === "refunded";
  const status = currentResult?.status ?? (currentMessage ? "error" : "pending");

  const title = success ? "Payment confirmed" : refunded ? "Payment refunded" : failed ? "Payment not completed" : currentMessage ? "We could not check your payment" : "Payment processing";
  const heading = success ? "You're all set" : refunded ? "This payment was refunded" : failed ? "This payment wasn't approved" : currentMessage ? "Your payment status is unavailable" : "We're checking your payment";

  return (
    <main className="grid min-h-screen place-items-center bg-[radial-gradient(ellipse_at_top,_#FFF8EE_0%,_#F2E3D2_56%,_#EAD4BE_100%)] px-4 py-10 text-[#2C1D13]">
      <section className="w-full max-w-2xl overflow-hidden rounded-[28px] border border-[#DDC7B3] bg-[#FFFCF8] shadow-[0_24px_80px_-36px_rgba(63,37,19,0.4)]" aria-live="polite">
        <div className={`h-1.5 ${success ? "bg-[#398452]" : refunded ? "bg-[#8062A6]" : failed || currentMessage ? "bg-[#B44A3D]" : "bg-[#B77843]"}`} />
        <div className="p-6 sm:p-9">
          {currentResult?.mode === "test" && <p className="mb-5 rounded-xl border border-[#E5D7B5] bg-[#FFF8E7] px-4 py-2.5 text-xs font-medium text-[#74551C]">Test mode: this is a simulated payment. No real funds are moved.</p>}
          <div className="flex items-center gap-4">
            <StatusMark status={status} />
            <div>
              <p className={`text-[11px] font-bold uppercase tracking-[0.2em] ${success ? "text-[#287344]" : refunded ? "text-[#674A91]" : failed || currentMessage ? "text-[#A33228]" : "text-[#955221]"}`}>{title}</p>
              <h1 className="mt-1 font-serif text-2xl font-bold sm:text-3xl">{heading}</h1>
            </div>
          </div>

          <p className="mt-5 max-w-xl text-sm leading-6 text-[#725D4D]">
            {success
              ? `Razorpay confirmed your ${currentResult?.plan.name} payment. Your transaction reference is below.`
              : refunded
                ? "Razorpay reports that this payment was refunded. Your bank may take additional time to show the credit."
                : failed
                  ? "Your bank or payment provider did not approve this attempt. Try another available payment method. If your account shows a debit, wait for the bank's reversal or contact support before paying again."
                : currentMessage || "Keep this page open while we check the final status with Razorpay. Do not start another payment while this attempt is unresolved."}
          </p>

          {currentResult && (
            <div className="mt-7 rounded-2xl border border-[#E8DCCF] bg-[#FBF5EE] p-5">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#E8DCCF] pb-4">
                <div>
                  <p className="text-xs font-medium text-[#876C57]">{success ? "Paid" : refunded ? "Original payment" : "Payment amount"}</p>
                  <p className="mt-1 font-serif text-3xl font-bold text-[#743D1D]">{formatAmount(currentResult.amount, currentResult.currency)}</p>
                </div>
                <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#60452F]">{currentResult.plan.name}</span>
              </div>
              <dl className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                <div><dt className="text-xs text-[#907B69]">Order reference</dt><dd className="mt-1 break-all font-mono text-xs font-semibold">{currentResult.orderId}</dd></div>
                {currentResult.paymentId && <div><dt className="text-xs text-[#907B69]">Transaction reference</dt><dd className="mt-1 break-all font-mono text-xs font-semibold">{currentResult.paymentId}</dd></div>}
                {currentResult.method && <div><dt className="text-xs text-[#907B69]">Payment method</dt><dd className="mt-1 font-semibold capitalize">{currentResult.method.replaceAll("_", " ")}</dd></div>}
                {currentResult.refundedAmount ? <div><dt className="text-xs text-[#907B69]">Refunded</dt><dd className="mt-1 font-semibold">{formatAmount(currentResult.refundedAmount, currentResult.currency)}</dd></div> : null}
              </dl>
            </div>
          )}

          {currentMessage && currentResult && <p role="status" className="mt-4 rounded-xl bg-[#FFF2EF] px-4 py-3 text-sm text-[#8A342B]">{currentMessage}</p>}
          {timedOut && !success && <p role="status" className="mt-4 rounded-xl bg-[#F7EFE6] px-4 py-3 text-sm text-[#725D4D]">Automatic checks paused after two minutes. Check again or resume this same checkout.</p>}
          {checking && <p role="status" className="mt-4 flex items-center gap-2 text-xs text-[#876C57]"><span className="size-3 animate-spin rounded-full border-2 border-[#DDC7B3] border-t-[#743D1D]" />Checking securely with Razorpay...</p>}

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            {success ? (
              <>
                <Link href="/membership" className="flex min-h-12 flex-1 items-center justify-center rounded-xl bg-linear-to-b from-[#9C582C] to-[#743D1D] px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:brightness-110">Continue to membership</Link>
                <Link href={`/checkout/${currentResult!.plan.slug}`} onClick={() => { const key = `bfg-payment-order:${currentResult!.plan.slug}`; if (window.localStorage.getItem(key) === currentResult!.orderId) window.localStorage.removeItem(key); }} className="flex min-h-12 flex-1 items-center justify-center rounded-xl border border-[#D8BFA8] bg-white px-5 py-3 text-center text-sm font-semibold text-[#743D1D] transition hover:bg-[#FBF5EE]">Purchase this plan again</Link>
              </>
            ) : refunded ? (
              <Link href="/membership" className="flex min-h-12 flex-1 items-center justify-center rounded-xl bg-[#743D1D] px-5 py-3 text-sm font-semibold text-white">Return to membership</Link>
            ) : failed ? (
              <>
                <Link href={`/checkout/${currentResult!.plan.slug}`} className="flex min-h-12 flex-1 items-center justify-center rounded-xl bg-linear-to-b from-[#9C582C] to-[#743D1D] px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:brightness-110">Try again or choose another method</Link>
                <Link href="/contact" className="flex min-h-12 flex-1 items-center justify-center rounded-xl border border-[#D8BFA8] bg-white px-5 py-3 text-sm font-semibold text-[#743D1D] transition hover:bg-[#FBF5EE]">Contact support</Link>
              </>
            ) : (
              <>
                <button type="button" onClick={() => void refreshStatus()} disabled={checking} className="min-h-12 flex-1 rounded-xl bg-[#743D1D] px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">Check payment status</button>
                {currentResult && <Link href={`/checkout/${currentResult.plan.slug}`} className="flex min-h-12 flex-1 items-center justify-center rounded-xl border border-[#D8BFA8] bg-white px-5 py-3 text-sm font-semibold text-[#743D1D]">Resume this checkout</Link>}
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

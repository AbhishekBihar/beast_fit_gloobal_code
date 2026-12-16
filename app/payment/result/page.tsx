import { Suspense } from "react";
import PaymentResultClient from "./payment-result-client";

export const metadata = {
  title: "Payment status | Beast Fit Global",
  robots: { index: false, follow: false },
};

export default function PaymentResultPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>;
}) {
  return (
    <Suspense fallback={<main className="grid min-h-screen place-items-center bg-[#F2E3D2] p-6 text-[#472D1B]">Loading payment result…</main>}>
      <PaymentResultSearchParams searchParams={searchParams} />
    </Suspense>
  );
}

async function PaymentResultSearchParams({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>;
}) {
  const { orderId } = await searchParams;
  return <PaymentResultClient orderId={orderId ?? ""} />;
}

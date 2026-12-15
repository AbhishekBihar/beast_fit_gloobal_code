import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  ArrowLeft01Icon,
} from "@hugeicons/core-free-icons";
import { membershipPlans } from "@/components/membership/memberships";
import CheckoutPaymentCard from "@/components/checkout/checkout-client";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export async function generateMetadata({ params }: CheckoutPageProps): Promise<Metadata> {
  const { slug } = await params;
  const plan = membershipPlans.find((item) => item.slug === slug);
  if (!plan) return { title: "Checkout", robots: { index: false, follow: false } };
  return { ...pageMetadata(`Checkout: ${plan.name}`, `Complete your Beast Fit Global ${plan.name} membership checkout.`, `/checkout/${slug}`), robots: { index: false, follow: false } };
}

interface CheckoutPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return membershipPlans.map((plan) => ({ slug: plan.slug }));
}

export default function CheckoutPage({ params }: CheckoutPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F2E3D2] px-5 py-8 text-[#2C1D13] md:px-10 md:py-12">
          <div className="mx-auto max-w-6xl animate-pulse">
            <div className="h-5 w-36 rounded bg-[#D8BFA8]" />
            <div className="mt-8 grid gap-7 lg:grid-cols-[1fr_0.78fr] lg:gap-12">
              <div className="space-y-4">
                <div className="h-12 w-2/3 rounded bg-[#D8BFA8]" />
                <div className="h-40 rounded-2xl bg-[#FAF1E8]" />
              </div>
              <div className="h-96 rounded-3xl bg-[#FAF1E8]" />
            </div>
          </div>
        </main>
      }
    >
      <CheckoutContent params={params} />
    </Suspense>
  );
}

async function CheckoutContent({ params }: CheckoutPageProps) {
  const { slug } = await params;
  const plan = membershipPlans.find((item) => item.slug === slug);

  if (!plan) notFound();

  return (
    <main className="min-h-screen bg-[#F2E3D2] px-5 py-8 text-[#2C1D13] md:px-10 md:py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/membership"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-[#743D1D] transition-colors hover:text-[#9C582C]"
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={18} />
          All membership plans
        </Link>

        <div className="grid items-start gap-7 lg:grid-cols-[1fr_0.78fr] lg:gap-12">
          <section>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9C582C]">
              Your training plan
            </p>
            <h1 className="mt-2 font-serif text-4xl font-bold md:text-6xl">
              {plan.name}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#765C49]">
              Build a routine that works for you with the {plan.name} plan.
              Explore the features included to help you stay consistent and
              make progress.
            </p>

            <div className="mt-7 rounded-2xl border border-[#D8BFA8] bg-[#FAF1E8] p-5 md:p-6">
              <h2 className="text-xl font-bold">Included in your plan</h2>
              <ul className="mt-4 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm leading-6 text-[#472D1B] md:text-base"
                  >
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      size={22}
                      className="shrink-0 text-[#9C582C]"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <CheckoutPaymentCard plan={plan} />
        </div>
      </div>
    </main>
  );
}

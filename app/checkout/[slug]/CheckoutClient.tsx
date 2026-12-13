"use client";

import React, { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ShieldEnergyIcon,
  LockPasswordIcon,
} from "@hugeicons/core-free-icons";
import { membershipPlans } from "@/components/membership/memberships";
import MemberDetailsForm from "./MemberDetailsForm";
import PaymentMethodSelector from "./PaymentMethodSelector";
import OrderSummaryCard from "./OrderSummaryCard";
import {
  parsePriceToNumber,
  calculatePricing,
  evaluatePromoCode,
  type Region,
  type IndiaMethod,
  type IntlMethod,
} from "./types";

export default function CheckoutClient() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  const plan = useMemo(
    () => membershipPlans.find((p) => p.slug === slug) || membershipPlans[0],
    [slug]
  );

  const basePriceInr = useMemo(
    () => parsePriceToNumber(plan.price),
    [plan.price]
  );

  const [region, setRegion] = useState<Region>("india");
  const [indiaMethod, setIndiaMethod] = useState<IndiaMethod>("upi");
  const [intlMethod, setIntlMethod] = useState<IntlMethod>("intl-card");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [upiId, setUpiId] = useState("");
  const [selectedBank, setSelectedBank] = useState("HDFC Bank");

  const [promoInput, setPromoInput] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoMessage, setPromoMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [isProcessing, setIsProcessing] = useState(false);

  const pricing = useMemo(
    () => calculatePricing(basePriceInr, discountPercent, region),
    [basePriceInr, discountPercent, region]
  );

  const handleApplyPromo = () => {
    const result = evaluatePromoCode(promoInput);
    setDiscountPercent(result.discountPercent);
    setPromoMessage(result.message);
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // =========================================================================
    // GATEWAY INTEGRATION HOOK:
    // - India: create Razorpay/Cashfree order on server -> open checkout modal
    // - International: create Stripe Checkout/PaymentIntent or PayPal order
    // =========================================================================

    setTimeout(() => {
      setIsProcessing(false);
      alert(
        `Ready to trigger ${
          region === "india"
            ? `Razorpay (${indiaMethod.toUpperCase()}) for ₹${pricing.totalInr.toLocaleString("en-IN")}`
            : `Stripe/PayPal (${intlMethod.toUpperCase()}) for $${pricing.totalUsd}`
        } for ${plan.name}`
      );
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full bg-[#F2E3D2] px-4 py-8 text-[#2C1D13] sm:px-6 lg:px-8 lg:py-12">
      <div className="pointer-events-none fixed left-1/2 top-0 h-80 w-150 max-w-full -translate-x-1/2 rounded-full bg-[#E8C9A3]/50 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#D8BFA8] pb-5">
          <Link
            href="/#membership-plans-heading"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#743D1D] transition-colors hover:text-[#2C1D13]"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} size={18} />
            <span>Back to Plans</span>
          </Link>

          <div className="flex items-center gap-4 text-xs font-medium text-[#765C49]">
            <span className="inline-flex items-center gap-1.5">
              <HugeiconsIcon
                icon={LockPasswordIcon}
                size={15}
                className="text-[#9C582C]"
              />
              256-Bit SSL Encrypted
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <HugeiconsIcon
                icon={ShieldEnergyIcon}
                size={15}
                className="text-[#9C582C]"
              />
              PCI-DSS Compliant
            </span>
          </div>
        </div>

        <form
          onSubmit={handlePaymentSubmit}
          className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
        >
          <div className="space-y-6 lg:col-span-7">
            <MemberDetailsForm
              region={region}
              fullName={fullName}
              email={email}
              phone={phone}
              onFullNameChange={setFullName}
              onEmailChange={setEmail}
              onPhoneChange={setPhone}
            />

            <PaymentMethodSelector
              region={region}
              indiaMethod={indiaMethod}
              intlMethod={intlMethod}
              upiId={upiId}
              selectedBank={selectedBank}
              onRegionChange={setRegion}
              onIndiaMethodChange={setIndiaMethod}
              onIntlMethodChange={setIntlMethod}
              onUpiIdChange={setUpiId}
              onSelectedBankChange={setSelectedBank}
            />
          </div>

          <OrderSummaryCard
            plan={plan}
            plans={membershipPlans}
            region={region}
            pricing={pricing}
            promoInput={promoInput}
            discountPercent={discountPercent}
            promoMessage={promoMessage}
            isProcessing={isProcessing}
            onPlanChange={(nextSlug) => router.push(`/checkout/${nextSlug}`)}
            onPromoInputChange={setPromoInput}
            onApplyPromo={handleApplyPromo}
          />
        </form>
      </div>
    </div>
  );
}
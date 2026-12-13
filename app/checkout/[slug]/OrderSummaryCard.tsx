"use client";

import React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  LockPasswordIcon,
  Ticket01Icon,
  SparklesIcon,
} from "@hugeicons/core-free-icons";
import type { MembershipPlan } from "@/components/membership/memberships";
import type { Region, PricingBreakdown } from "./types";

interface OrderSummaryCardProps {
  plan: MembershipPlan;
  plans: MembershipPlan[];
  region: Region;
  pricing: PricingBreakdown;
  promoInput: string;
  discountPercent: number;
  promoMessage: { type: "success" | "error"; text: string } | null;
  isProcessing: boolean;
  onPlanChange: (slug: string) => void;
  onPromoInputChange: (value: string) => void;
  onApplyPromo: () => void;
}

export default function OrderSummaryCard({
  plan,
  plans,
  region,
  pricing,
  promoInput,
  discountPercent,
  promoMessage,
  isProcessing,
  onPlanChange,
  onPromoInputChange,
  onApplyPromo,
}: OrderSummaryCardProps) {
  return (
    <div className="lg:sticky lg:top-8 lg:col-span-5">
      <div className="overflow-hidden rounded-[26px] bg-linear-to-b from-[#5E3419] to-[#2D180A] p-6 text-white shadow-[0_22px_44px_-14px_rgba(45,24,10,0.45)] sm:p-7">
        <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-5">
          <div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#E0B574]">
              <HugeiconsIcon icon={SparklesIcon} size={13} />
              Selected Membership
            </span>
            <h3 className="mt-1 font-serif text-2xl font-bold text-white">
              {plan.name}
            </h3>
            <p className="text-xs text-[#E8D2B9]">
              Billed {plan.billingCycle.replace("/", "").replace("*", "")}
            </p>
          </div>

          <select
            aria-label="Switch membership plan"
            value={plan.slug}
            onChange={(e) => onPlanChange(e.target.value)}
            className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-[#F5D9A8] outline-none backdrop-blur-sm"
          >
            {plans.map((p) => (
              <option
                key={p.id}
                value={p.slug}
                className="bg-[#2D180A] text-white"
              >
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <ul className="mt-5 space-y-2.5 border-b border-white/15 pb-5">
          {plan.features.slice(0, 4).map((feat) => (
            <li
              key={feat}
              className="flex items-center gap-2.5 text-xs text-[#F5E6D3]"
            >
              <HugeiconsIcon
                icon={CheckmarkCircle02Icon}
                size={15}
                className="shrink-0 text-[#E0B574]"
              />
              <span>{feat}</span>
            </li>
          ))}
          {plan.features.length > 4 && (
            <li className="pl-6 text-[11px] italic text-[#E0B574]">
              + {plan.features.length - 4} more included benefits
            </li>
          )}
        </ul>

        <div className="mt-5 border-b border-white/15 pb-5">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <HugeiconsIcon
                icon={Ticket01Icon}
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#E0B574]"
              />
              <input
                type="text"
                value={promoInput}
                onChange={(e) => onPromoInputChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    onApplyPromo();
                  }
                }}
                placeholder="Promo code (try FIT10)"
                className="w-full rounded-xl border border-white/20 bg-white/10 py-2.5 pl-10 pr-3 text-xs text-white placeholder-[#D9BEA3] outline-none focus:border-[#E0B574]"
              />
            </div>
            <button
              type="button"
              onClick={onApplyPromo}
              className="rounded-xl bg-white/15 px-4 py-2.5 text-xs font-bold text-[#F5D9A8] transition hover:bg-white/25"
            >
              Apply
            </button>
          </div>
          {promoMessage && (
            <p
              className={`mt-2 text-xs ${
                promoMessage.type === "success"
                  ? "text-[#81C784]"
                  : "text-[#FFAB91]"
              }`}
            >
              {promoMessage.text}
            </p>
          )}
        </div>

        <div className="mt-5 space-y-2.5 text-sm">
          <div className="flex justify-between text-[#E8D2B9]">
            <span>Plan Price</span>
            <span>
              {region === "india"
                ? `₹${pricing.baseInr.toLocaleString("en-IN")}`
                : `$${pricing.baseUsd.toFixed(2)} USD`}
            </span>
          </div>

          {discountPercent > 0 && (
            <div className="flex justify-between text-[#81C784]">
              <span>Discount ({discountPercent}%)</span>
              <span>
                {region === "india"
                  ? `-₹${pricing.discountInr.toLocaleString("en-IN")}`
                  : `-$${pricing.discountUsd.toFixed(2)} USD`}
              </span>
            </div>
          )}

          {region === "india" && (
            <div className="flex justify-between text-[#E8D2B9]">
              <span>GST (18%)</span>
              <span>₹{pricing.gstInr.toLocaleString("en-IN")}</span>
            </div>
          )}

          <div className="flex items-baseline justify-between border-t border-white/20 pt-3.5">
            <span className="font-serif text-base font-bold text-white">
              Total Payable
            </span>
            <div className="text-right">
              <span className="font-serif text-2xl font-bold text-[#F5D9A8]">
                {region === "india"
                  ? `₹${pricing.totalInr.toLocaleString("en-IN")}`
                  : `$${pricing.totalUsd.toFixed(2)}`}
              </span>
              <span className="ml-1 text-xs text-[#E8D2B9]">
                {region === "india" ? "INR" : "USD"}
              </span>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={isProcessing}
          className="mt-6 flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#E0B574] to-[#C28A4A] px-5 py-3.5 text-sm font-bold text-[#2D180A] shadow-[0_10px_22px_-8px_rgba(224,181,116,0.5)] transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
        >
          <HugeiconsIcon icon={LockPasswordIcon} size={18} />
          <span>
            {isProcessing
              ? "Connecting to Gateway..."
              : region === "india"
              ? `Pay ₹${pricing.totalInr.toLocaleString("en-IN")} Securely`
              : `Pay $${pricing.totalUsd.toFixed(2)} USD Securely`}
          </span>
        </button>

        <p className="mt-4 text-center text-[11px] leading-relaxed text-[#D9BEA3]">
          {region === "india"
            ? "Powered by Razorpay • Instant activation on UPI, Cards & NetBanking"
            : "Powered by Stripe & PayPal • Zero hidden FX fees"}
        </p>
      </div>
    </div>
  );
}
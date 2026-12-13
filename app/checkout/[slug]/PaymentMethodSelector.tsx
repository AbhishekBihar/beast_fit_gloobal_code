"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CreditCardIcon,
  SmartPhone01Icon,
  BankIcon,
  Wallet01Icon,
  Globe02Icon,
} from "@hugeicons/core-free-icons";
import type { Region, IndiaMethod, IntlMethod } from "./types";

interface PaymentMethodSelectorProps {
  region: Region;
  indiaMethod: IndiaMethod;
  intlMethod: IntlMethod;
  upiId: string;
  selectedBank: string;
  onRegionChange: (region: Region) => void;
  onIndiaMethodChange: (method: IndiaMethod) => void;
  onIntlMethodChange: (method: IntlMethod) => void;
  onUpiIdChange: (upiId: string) => void;
  onSelectedBankChange: (bank: string) => void;
}

export default function PaymentMethodSelector({
  region,
  indiaMethod,
  intlMethod,
  upiId,
  selectedBank,
  onRegionChange,
  onIndiaMethodChange,
  onIntlMethodChange,
  onUpiIdChange,
  onSelectedBankChange,
}: PaymentMethodSelectorProps) {
  return (
    <div className="rounded-3xl border border-[#D8BFA8] bg-[#FAF1E8] p-6 shadow-[0_8px_22px_-10px_rgba(78,42,18,0.14)] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl font-bold text-[#2C1D13]">
            2. Payment Method
          </h2>
          <p className="mt-1 text-xs text-[#765C49]">
            Choose your region for local currency and instant checkout.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[#D8BFA8] bg-[#EFE0CF] p-1">
          <button
            type="button"
            onClick={() => onRegionChange("india")}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-all ${
              region === "india"
                ? "bg-[#5E3419] text-white shadow-sm"
                : "text-[#5E3419] hover:text-[#2C1D13]"
            }`}
          >
            <span>🇮🇳</span>
            <span>National (INR)</span>
          </button>

          <button
            type="button"
            onClick={() => onRegionChange("international")}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-all ${
              region === "international"
                ? "bg-[#5E3419] text-white shadow-sm"
                : "text-[#5E3419] hover:text-[#2C1D13]"
            }`}
          >
            <HugeiconsIcon icon={Globe02Icon} size={14} />
            <span>International (USD)</span>
          </button>
        </div>
      </div>

      <div className="mt-6">
        <AnimatePresence mode="wait">
          {region === "india" ? (
            <motion.div
              key="india-methods"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              <div
                onClick={() => onIndiaMethodChange("upi")}
                className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                  indiaMethod === "upi"
                    ? "border-[#9C582C] bg-white shadow-sm"
                    : "border-[#D8BFA8] bg-white/50 hover:bg-white/80"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      checked={indiaMethod === "upi"}
                      onChange={() => onIndiaMethodChange("upi")}
                      className="h-4 w-4 accent-[#9C582C]"
                    />
                    <HugeiconsIcon
                      icon={SmartPhone01Icon}
                      size={20}
                      className="text-[#9C582C]"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#2C1D13]">
                        UPI (Instant)
                      </p>
                      <p className="text-xs text-[#765C49]">
                        Google Pay, PhonePe, Paytm, BHIM QR
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#E8F5E9] px-2.5 py-0.5 text-[10px] font-bold text-[#2E7D32]">
                    ZERO FEE
                  </span>
                </div>

                {indiaMethod === "upi" && (
                  <div className="mt-4 border-t border-[#EFE0CF] pt-4">
                    <label className="block text-xs font-medium text-[#5E3419]">
                      Enter UPI ID (Optional — or scan QR on next step)
                    </label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => onUpiIdChange(e.target.value)}
                      placeholder="yourname@okhdfcbank"
                      className="mt-1.5 w-full rounded-xl border border-[#D8BFA8] bg-[#FAF1E8]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#9C582C]"
                    />
                  </div>
                )}
              </div>

              <div
                onClick={() => onIndiaMethodChange("card")}
                className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                  indiaMethod === "card"
                    ? "border-[#9C582C] bg-white shadow-sm"
                    : "border-[#D8BFA8] bg-white/50 hover:bg-white/80"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    checked={indiaMethod === "card"}
                    onChange={() => onIndiaMethodChange("card")}
                    className="h-4 w-4 accent-[#9C582C]"
                  />
                  <HugeiconsIcon
                    icon={CreditCardIcon}
                    size={20}
                    className="text-[#9C582C]"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#2C1D13]">
                      Credit / Debit Cards
                    </p>
                    <p className="text-xs text-[#765C49]">
                      Visa, Mastercard, RuPay, Maestro (EMI Available)
                    </p>
                  </div>
                </div>

                {indiaMethod === "card" && (
                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#EFE0CF] pt-4">
                    <input
                      type="text"
                      placeholder="Card Number"
                      className="col-span-2 rounded-xl border border-[#D8BFA8] bg-[#FAF1E8]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#9C582C]"
                    />
                    <input
                      type="text"
                      placeholder="MM / YY"
                      className="rounded-xl border border-[#D8BFA8] bg-[#FAF1E8]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#9C582C]"
                    />
                    <input
                      type="password"
                      maxLength={4}
                      placeholder="CVV"
                      className="rounded-xl border border-[#D8BFA8] bg-[#FAF1E8]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#9C582C]"
                    />
                  </div>
                )}
              </div>

              <div
                onClick={() => onIndiaMethodChange("netbanking")}
                className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                  indiaMethod === "netbanking"
                    ? "border-[#9C582C] bg-white shadow-sm"
                    : "border-[#D8BFA8] bg-white/50 hover:bg-white/80"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    checked={indiaMethod === "netbanking"}
                    onChange={() => onIndiaMethodChange("netbanking")}
                    className="h-4 w-4 accent-[#9C582C]"
                  />
                  <HugeiconsIcon
                    icon={BankIcon}
                    size={20}
                    className="text-[#9C582C]"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#2C1D13]">
                      Net Banking
                    </p>
                    <p className="text-xs text-[#765C49]">
                      SBI, HDFC, ICICI, Axis & 50+ Indian Banks
                    </p>
                  </div>
                </div>

                {indiaMethod === "netbanking" && (
                  <div className="mt-4 border-t border-[#EFE0CF] pt-4">
                    <select
                      value={selectedBank}
                      onChange={(e) => onSelectedBankChange(e.target.value)}
                      className="w-full rounded-xl border border-[#D8BFA8] bg-[#FAF1E8]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#9C582C]"
                    >
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>State Bank of India (SBI)</option>
                      <option>Axis Bank</option>
                      <option>Kotak Mahindra Bank</option>
                    </select>
                  </div>
                )}
              </div>

              <div
                onClick={() => onIndiaMethodChange("wallet")}
                className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                  indiaMethod === "wallet"
                    ? "border-[#9C582C] bg-white shadow-sm"
                    : "border-[#D8BFA8] bg-white/50 hover:bg-white/80"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    checked={indiaMethod === "wallet"}
                    onChange={() => onIndiaMethodChange("wallet")}
                    className="h-4 w-4 accent-[#9C582C]"
                  />
                  <HugeiconsIcon
                    icon={Wallet01Icon}
                    size={20}
                    className="text-[#9C582C]"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#2C1D13]">
                      Wallets & Pay Later
                    </p>
                    <p className="text-xs text-[#765C49]">
                      Amazon Pay, Paytm Wallet, Simpl, LazyPay
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="intl-methods"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              <div
                onClick={() => onIntlMethodChange("intl-card")}
                className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                  intlMethod === "intl-card"
                    ? "border-[#9C582C] bg-white shadow-sm"
                    : "border-[#D8BFA8] bg-white/50 hover:bg-white/80"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      checked={intlMethod === "intl-card"}
                      onChange={() => onIntlMethodChange("intl-card")}
                      className="h-4 w-4 accent-[#9C582C]"
                    />
                    <HugeiconsIcon
                      icon={CreditCardIcon}
                      size={20}
                      className="text-[#9C582C]"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#2C1D13]">
                        International Credit / Debit Card
                      </p>
                      <p className="text-xs text-[#765C49]">
                        Visa, Mastercard, American Express, Discover, JCB
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-[#765C49]">
                    3D Secure 2.0
                  </span>
                </div>

                {intlMethod === "intl-card" && (
                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#EFE0CF] pt-4">
                    <input
                      type="text"
                      placeholder="Card Number"
                      className="col-span-2 rounded-xl border border-[#D8BFA8] bg-[#FAF1E8]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#9C582C]"
                    />
                    <input
                      type="text"
                      placeholder="MM / YY"
                      className="rounded-xl border border-[#D8BFA8] bg-[#FAF1E8]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#9C582C]"
                    />
                    <input
                      type="password"
                      maxLength={4}
                      placeholder="CVC / CVV"
                      className="rounded-xl border border-[#D8BFA8] bg-[#FAF1E8]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#9C582C]"
                    />
                    <input
                      type="text"
                      placeholder="Billing Country / ZIP Code"
                      className="col-span-2 rounded-xl border border-[#D8BFA8] bg-[#FAF1E8]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#9C582C]"
                    />
                  </div>
                )}
              </div>

              <div
                onClick={() => onIntlMethodChange("paypal")}
                className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                  intlMethod === "paypal"
                    ? "border-[#9C582C] bg-white shadow-sm"
                    : "border-[#D8BFA8] bg-white/50 hover:bg-white/80"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    checked={intlMethod === "paypal"}
                    onChange={() => onIntlMethodChange("paypal")}
                    className="h-4 w-4 accent-[#9C582C]"
                  />
                  <HugeiconsIcon
                    icon={Globe02Icon}
                    size={20}
                    className="text-[#9C582C]"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#2C1D13]">
                      PayPal Express Checkout
                    </p>
                    <p className="text-xs text-[#765C49]">
                      Pay safely in USD, EUR, GBP, AUD, or CAD
                    </p>
                  </div>
                </div>
              </div>

              <div
                onClick={() => onIntlMethodChange("apple-google-pay")}
                className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                  intlMethod === "apple-google-pay"
                    ? "border-[#9C582C] bg-white shadow-sm"
                    : "border-[#D8BFA8] bg-white/50 hover:bg-white/80"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    checked={intlMethod === "apple-google-pay"}
                    onChange={() => onIntlMethodChange("apple-google-pay")}
                    className="h-4 w-4 accent-[#9C582C]"
                  />
                  <HugeiconsIcon
                    icon={SmartPhone01Icon}
                    size={20}
                    className="text-[#9C582C]"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#2C1D13]">
                      Apple Pay / Google Pay
                    </p>
                    <p className="text-xs text-[#765C49]">
                      One-click biometric checkout via Stripe
                    </p>
                  </div>
                </div>
              </div>

              <div
                onClick={() => onIntlMethodChange("wire")}
                className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                  intlMethod === "wire"
                    ? "border-[#9C582C] bg-white shadow-sm"
                    : "border-[#D8BFA8] bg-white/50 hover:bg-white/80"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    checked={intlMethod === "wire"}
                    onChange={() => onIntlMethodChange("wire")}
                    className="h-4 w-4 accent-[#9C582C]"
                  />
                  <HugeiconsIcon
                    icon={BankIcon}
                    size={20}
                    className="text-[#9C582C]"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#2C1D13]">
                      International Bank Transfer (SWIFT / SEPA)
                    </p>
                    <p className="text-xs text-[#765C49]">
                      Direct bank wire with automated invoice receipt
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
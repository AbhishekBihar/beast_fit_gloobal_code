"use client";

import React from "react";
import type { Region } from "./types";

interface MemberDetailsFormProps {
  region: Region;
  fullName: string;
  email: string;
  phone: string;
  onFullNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
}

export default function MemberDetailsForm({
  region,
  fullName,
  email,
  phone,
  onFullNameChange,
  onEmailChange,
  onPhoneChange,
}: MemberDetailsFormProps) {
  return (
    <div className="rounded-3xl border border-[#D8BFA8] bg-[#FAF1E8] p-6 shadow-[0_8px_22px_-10px_rgba(78,42,18,0.14)] sm:p-7">
      <h2 className="font-serif text-xl font-bold text-[#2C1D13]">
        1. Member Details
      </h2>
      <p className="mt-1 text-xs text-[#765C49]">
        Your onboarding details and WhatsApp coach invite will be sent here.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#5E3419]">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => onFullNameChange(e.target.value)}
            placeholder="e.g. Aarav Sharma"
            className="mt-1.5 w-full rounded-xl border border-[#D8BFA8] bg-white/80 px-4 py-3 text-sm text-[#2C1D13] placeholder-[#A38A75] outline-none transition focus:border-[#9C582C] focus:ring-2 focus:ring-[#9C582C]/20"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#5E3419]">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-xl border border-[#D8BFA8] bg-white/80 px-4 py-3 text-sm text-[#2C1D13] placeholder-[#A38A75] outline-none transition focus:border-[#9C582C] focus:ring-2 focus:ring-[#9C582C]/20"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#5E3419]">
            WhatsApp Number *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => onPhoneChange(e.target.value)}
            placeholder={
              region === "india" ? "+91 98765 43210" : "+1 (555) 234-5678"
            }
            className="mt-1.5 w-full rounded-xl border border-[#D8BFA8] bg-white/80 px-4 py-3 text-sm text-[#2C1D13] placeholder-[#A38A75] outline-none transition focus:border-[#9C582C] focus:ring-2 focus:ring-[#9C582C]/20"
          />
        </div>
      </div>
    </div>
  );
}
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Tick02Icon,
  ArrowRight01Icon,
  StarIcon,
} from "@hugeicons/core-free-icons";
import { membershipPlans } from "./memberships";

type MembershipLayout = "row" | "column" | "col";

interface MembershipOptionsProps {
  layout?: MembershipLayout;
}

export default function MembershipOptions({
  layout = "row",
}: MembershipOptionsProps) {
  const isColumn = layout === "column" || layout === "col";

  return (
    <section
      aria-labelledby="membership-options-heading"
      className="relative w-full overflow-x-clip bg-[#f2e3d2] px-4 py-7 sm:px-6 sm:py-12 lg:px-8 lg:pt-14 lg:pb-0"
    >
      {/* soft ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-xl max-w-full -translate-x-1/2 rounded-full bg-[#e8c9a3]/50 blur-3xl" />

      <div
        className={`relative mx-auto ${
          isColumn ? "max-w-xl" : "max-w-6xl"
        }`}
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-5 flex max-w-xl flex-col items-center text-center sm:mb-10"
        >
          <h2
            id="membership-options-heading"
            className="font-serif text-[26px] font-bold leading-tight tracking-tight text-[#2d180a] sm:text-4xl"
          >
            Membership <span className="text-[#8c5a32]">Options</span>
          </h2>
          <div className="mt-2.5 h-0.75 w-12 rounded-full bg-[#a66a27] sm:mt-3" />
          <p className="mt-2.5 text-[13.5px] leading-snug text-[#65462f] sm:mt-3 sm:text-[15px] sm:leading-relaxed">
            Choose a plan that fits your goal, lifestyle and level of support.
          </p>
        </motion.div>

        {/* Row mode stays horizontally scrollable at every screen size.
            Column mode: card below card vertically */}
        <div
          className={
            isColumn
              ? "flex flex-col gap-5 pt-4 sm:gap-6 sm:pt-5 lg:pb-0"
              : `
                -mx-4 flex snap-x snap-mandatory items-stretch gap-3.5 overflow-x-auto
                scroll-smooth px-4 pb-5 pt-5
                scrollbar-none [&::-webkit-scrollbar]:hidden
                sm:-mx-6 sm:gap-4 sm:px-6 sm:pb-6 sm:pt-6
                lg:mx-0 lg:items-center lg:gap-6 lg:px-0 lg:pt-6 lg:pb-0
              `
          }
        >
          {membershipPlans.map((plan, index) => {
            const hot = plan.highlighted;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: 0.08 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`
                  relative flex flex-col justify-between overflow-visible
                  rounded-3xl p-4 sm:rounded-[26px] sm:p-6
                  lg:transition-transform lg:duration-300 lg:hover:-translate-y-1.5
                  ${
                    isColumn
                      ? "w-full"
                      : "w-[82vw] max-w-85 shrink-0 snap-center sm:w-85"
                  }
                  ${
                    hot
                      ? `bg-linear-to-b from-[#5e3419] to-[#2d180a] text-white shadow-[0_18px_36px_-14px_rgba(45,24,10,0.65)] ${
                          isColumn ? "" : "lg:py-9"
                        }`
                      : "border border-[#e3ceb7] bg-[#fbf6f0] text-[#2d180a] shadow-[0_8px_22px_-10px_rgba(78,42,18,0.18)]"
                  }
                `}
              >
                {/* decorative corner glow on highlighted card */}
                {hot && (
                  <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#d9a877]/25 blur-2xl" />
                )}

                {/* Badge */}
                {plan.badge && (
                  <span className="absolute -top-3.5 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-linear-to-r from-[#e0b574] to-[#c28a4a] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2d180a] shadow-md sm:px-3.5 sm:py-1">
                    <HugeiconsIcon
                      icon={StarIcon}
                      size={11}
                      strokeWidth={2}
                      className="fill-[#2d180a]"
                    />
                    {plan.badge}
                  </span>
                )}

                <div className="relative">
                  {/* Name */}
                  <h3
                    className={`font-serif text-[19px] font-bold leading-snug sm:text-[22px] ${
                      hot ? "text-[#f5d9a8]" : "text-[#2d180a]"
                    }`}
                  >
                    {plan.name}
                  </h3>

                  {/* Price */}
                  <div className="mt-2 flex items-baseline gap-1.5 sm:mt-3">
                    <span
                      className={`font-serif text-[30px] font-bold leading-none tracking-tight sm:text-[38px] ${
                        hot ? "text-white" : "text-[#2d180a]"
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        hot ? "text-[#e8d2b9]" : "text-[#6c4b34]"
                      }`}
                    >
                      {plan.billingCycle}
                    </span>
                  </div>

                  <div
                    className={`my-3 h-px w-full sm:my-4 ${
                      hot ? "bg-white/15" : "bg-[#e5d1bc]"
                    }`}
                  />

                  {/* Features */}
                  <ul className="space-y-2.5 sm:space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-2.5 text-[13px] leading-snug sm:text-[13.5px] ${
                          hot ? "text-[#f5e6d3]" : "text-[#472d1b]"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full sm:mt-px sm:h-5 sm:w-5 ${
                            hot
                              ? "bg-[#e0b574] text-[#2d180a]"
                              : "bg-[#5e3419]/10 text-[#5e3419]"
                          }`}
                        >
                          <HugeiconsIcon
                            icon={Tick02Icon}
                            size={11}
                            strokeWidth={3}
                          />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="relative mt-5 sm:mt-6">
                  <Link
                    href={`/checkout/${plan.slug}`}
                    className={`group flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-[13.5px] font-semibold transition-all duration-300 active:scale-[0.98] sm:px-5 sm:py-3.5 sm:text-sm ${
                      hot
                        ? "bg-linear-to-r from-[#e0b574] to-[#c28a4a] text-[#2d180a] shadow-[0_10px_22px_-8px_rgba(224,181,116,0.6)] hover:brightness-110"
                        : "bg-linear-to-b from-[#5e3419] to-[#42220d] text-[#fdf8f3] shadow-md shadow-[#42220d]/20 hover:brightness-110"
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={16}
                      strokeWidth={2.2}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
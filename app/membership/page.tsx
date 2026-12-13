
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  ArrowRight01Icon,
  StarIcon,
} from "@hugeicons/core-free-icons";
import { membershipPlans } from "@/components/membership/memberships";

export default function MembershipPlans() {
  return (
    <section
      aria-labelledby="membership-plans-heading"
      className="relative w-full overflow-hidden bg-[#F2E3D2] px-4 py-12 text-[#2C1D13] sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-150 max-w-full -translate-x-1/2 rounded-full bg-[#E8C9A3]/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto mb-10 flex max-w-2xl flex-col items-center text-center sm:mb-14"
        >
          <p className="font-serif text-lg font-semibold italic text-[#9C582C]">
            Membership Plans
          </p>

          <h2
            id="membership-plans-heading"
            className="mt-2 font-serif text-[28px] font-bold leading-tight tracking-tight text-[#2C1D13] sm:text-4xl md:text-5xl"
          >
            Choose Your{" "}
            <span className="text-[#9C582C]">Fitness Journey</span>
          </h2>

          <div className="mt-4 h-1 w-14 rounded-full bg-[#A66A27]" />

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#765C49] sm:text-base">
            Find the right membership plan for your fitness goals.
            Start your journey with expert guidance and personalized support.
          </p>
        </motion.div>

        {/* Show every membership plan together on the plans page. */}
        <div
          className="
            grid grid-cols-1 items-stretch gap-5 pt-5
            sm:grid-cols-2 sm:gap-6
            lg:grid-cols-3 lg:gap-7
          "
        >
          {membershipPlans.map((plan, index) => {
            const highlighted = plan.highlighted;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: 0.08 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className={`
                  relative flex w-full flex-col
                  justify-between overflow-visible rounded-[26px] p-6
                  transition-shadow duration-300
                  sm:p-7
                  ${
                    highlighted
                      ? "bg-linear-to-b from-[#5E3419] to-[#2D180A] text-white shadow-[0_22px_44px_-14px_rgba(45,24,10,0.55)] lg:-my-3 lg:py-10"
                      : "border border-[#D8BFA8] bg-[#FAF1E8] text-[#2C1D13] shadow-[0_8px_22px_-10px_rgba(78,42,18,0.18)] hover:shadow-[0_18px_32px_-12px_rgba(78,42,18,0.25)]"
                  }
                `}
              >
                {/* Highlighted card glow */}
                {highlighted && (
                  <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-[#D9A877]/25 blur-3xl" />
                )}

                {/* Badge */}
                {plan.badge && (
                  <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-linear-to-r from-[#E0B574] to-[#C28A4A] px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#2D180A] shadow-md">
                    <HugeiconsIcon
                      icon={StarIcon}
                      size={12}
                      strokeWidth={2}
                      className="fill-[#2D180A]"
                    />
                    {plan.badge}
                  </span>
                )}

                {/* Plan content */}
                <div className="relative">

                  {/* Plan name */}
                  <h3
                    className={`font-serif text-xl font-bold sm:text-2xl ${
                      highlighted
                        ? "text-[#F5D9A8]"
                        : "text-[#2C1D13]"
                    }`}
                  >
                    {plan.name}
                  </h3>

                  {/* Price */}
                  <div className="mt-5 flex flex-wrap items-baseline gap-2">
                    <span
                      className={`font-serif text-4xl font-bold leading-none tracking-tight sm:text-[42px] ${
                        highlighted
                          ? "text-white"
                          : "text-[#2C1D13]"
                      }`}
                    >
                      {plan.price}
                    </span>

                    <span
                      className={`text-sm font-medium ${
                        highlighted
                          ? "text-[#E8D2B9]"
                          : "text-[#876C57]"
                      }`}
                    >
                      {plan.billingCycle}
                    </span>
                  </div>

                  {/* Divider */}
                  <div
                    className={`my-6 h-px w-full ${
                      highlighted
                        ? "bg-white/20"
                        : "bg-[#D8BFA8]"
                    }`}
                  />

                  {/* Features */}
                  <ul className="space-y-4">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-3 text-sm leading-relaxed ${
                          highlighted
                            ? "text-[#F5E6D3]"
                            : "text-[#472D1B]"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
                            highlighted
                              ? "bg-[#E0B574] text-[#2D180A]"
                              : "bg-[#743D1D]/10 text-[#743D1D]"
                          }`}
                        >
                          <HugeiconsIcon
                            icon={CheckmarkCircle02Icon}
                            size={14}
                            strokeWidth={2.5}
                          />
                        </span>

                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="relative mt-9">
                  <Link
                    href={`/checkout/${plan.slug}`}
                    className={`
                      group flex min-h-13 w-full items-center justify-center
                      gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold
                      transition-all duration-300 active:scale-[0.98]
                      ${
                        highlighted
                          ? "bg-linear-to-r from-[#E0B574] to-[#C28A4A] text-[#2D180A] shadow-[0_10px_22px_-8px_rgba(224,181,116,0.5)] hover:brightness-110"
                          : "bg-linear-to-b from-[#9C582C] to-[#743D1D] text-white shadow-md shadow-[#743D1D]/20 hover:brightness-110"
                      }
                    `}
                  >
                    <span>{plan.ctaLabel}</span>

                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={18}
                      strokeWidth={2.2}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 text-center text-xs leading-relaxed text-[#876C57]"
        >
        </motion.p>

      </div>
    </section>
  );
}

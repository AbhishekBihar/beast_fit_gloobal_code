"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";

interface ImpactStat {
  id: string;
  target: number;
  suffix?: string;
  decimals?: number;
  label: string;
  showStar?: boolean;
}

const IMPACT_STATS: ImpactStat[] = [
  {
    id: "clients",
    target: 10000,
    suffix: "+",
    decimals: 0,
    label: "Clients Transformed",
  },
  {
    id: "satisfaction",
    target: 100,
    suffix: "%",
    decimals: 0,
    label: "Client Satisfaction",
  },
  {
    id: "coaches",
    target: 20,
    suffix: "+",
    decimals: 0,
    label: "Expert Coaches",
  },
  {
    id: "rating",
    target: 4.9,
    decimals: 1,
    label: "Average Rating",
    showStar: true,
  },
];

function AnimatedCounter({
  target,
  suffix = "",
  decimals = 0,
  showStar = false,
  isInView,
  delay = 0,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
  showStar?: boolean;
  isInView: boolean;
  delay?: number;
}) {
  const count = useMotionValue(0);

  const formattedValue = useTransform(count, (latest) => {
    const num =
      decimals > 0
        ? latest.toFixed(decimals)
        : Math.round(latest).toLocaleString();
    return `${num}${suffix}`;
  });

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(count, target, {
      duration: 1.8,
      delay,
      ease: [0.22, 1, 0.36, 1],
    });

    return () => controls.stop();
  }, [isInView, count, target, delay]);

  return (
    <div className="inline-flex items-center justify-center gap-1 font-serif text-[28px] font-bold leading-none tracking-tight text-[#2d180a] sm:text-4xl">
      <motion.span>{formattedValue}</motion.span>
      {showStar && (
        <motion.span
          initial={{ scale: 0, rotate: -35 }}
          animate={
            isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -35 }
          }
          transition={{
            type: "spring",
            stiffness: 360,
            damping: 18,
            delay: delay + 0.65,
          }}
          className="inline-flex text-[#a66a27]"
          aria-hidden="true"
        >
          <HugeiconsIcon
            icon={StarIcon}
            size={22}
            strokeWidth={1.5}
            className="fill-[#a66a27] text-[#a66a27]"
          />
        </motion.span>
      )}
    </div>
  );
}

export default function OurImpact() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: "some" });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="our-impact-heading"
      className="w-full bg-[#f2e3d2] px-4 py-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1600px]">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-3 flex flex-col items-center"
        >
          <h2
            id="our-impact-heading"
            className="text-center font-serif text-2xl font-bold tracking-tight text-[#2d180a] sm:text-3xl"
          >
            Our <span className="text-[#8c5a32]">Impact</span>
          </h2>
          <div className="mt-1.5 h-0.75 w-10 rounded-full bg-[#a66a27]" />
        </motion.div>

        {/* Stats – directly on the section, no inner card */}
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {IMPACT_STATS.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 16 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
              }
              transition={{
                duration: 0.55,
                delay: 0.15 + index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -3 }}
              className="
                flex flex-col items-center justify-center border-[#d9bea3]
                px-1 py-3 text-center
                even:border-l
                nth-[n+3]:border-t
                lg:border-l lg:border-t-0 lg:py-0
                lg:nth-[n+3]:border-t-0
                lg:first:border-l-0
              "
            >
              <AnimatedCounter
                target={stat.target}
                suffix={stat.suffix}
                decimals={stat.decimals}
                showStar={stat.showStar}
                isInView={isInView}
                delay={0.2 + index * 0.12}
              />
              <p className="mt-1 text-xs font-medium text-[#65462f] sm:text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
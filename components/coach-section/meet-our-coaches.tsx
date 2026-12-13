
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  ChampionIcon,
  Award01Icon,
} from "@hugeicons/core-free-icons";

import { coachesData, type Coach } from "./coaches";

export type CoachLayoutMode = "grid" | "scroll" | "mobile-scroll";
export type CoachGridColumns = 2 | 3 | 4;

interface CoachStat {
  value: string;
  label: string;
}

interface CoachCardProps {
  coach: Coach;
  basePath?: string;
  className?: string;
  ctaLabel?: string;
}

interface CoachShowcaseProps {
  items?: readonly Coach[];

  layout?: CoachLayoutMode;
  columns?: CoachGridColumns;

  heading?: string;
  subheading?: string;
  description?: string;

  showHeader?: boolean;
  showStats?: boolean;
  showViewAll?: boolean;
  showAchievements?: boolean;

  stats?: CoachStat[];

  ctaLabel?: string;
  viewAllLabel?: string;

  basePath?: string;
  viewAllHref?: string;

  className?: string;
}

const levelStyle: Record<string, string> = {
  "International Level": "bg-[#2d180a] text-[#f5d9a8]",
  "National Level": "bg-[#8c5a32] text-white",
  "State Level": "bg-[#fbf6f0] text-[#59391f]",
};

/* ---------------------------------------
   Coach Card
--------------------------------------- */

export const CoachCard: React.FC<CoachCardProps> = ({
  coach,
  basePath = "/coaches",
  className = "",
  ctaLabel = "View Profile",
}) => {
  const visibleSpecialties = coach.specialties.slice(0, 2);
  const extra = Math.max(0, coach.specialties.length - 2);

  return (
    <Link
      href={`${basePath.replace(/\/+$/, "")}/${coach.slug}`}
      aria-label={`Meet coach ${coach.name}`}
      className={`
        group relative flex h-full flex-col overflow-hidden
        rounded-[22px] bg-linear-to-b
        from-[#d9b48a] via-[#e8d2b9] to-[#e3ceb7]
        p-[1.5px]
        shadow-[0_6px_18px_rgba(78,42,18,0.12)]
        transition-all duration-300
        active:scale-[0.98]
        lg:hover:-translate-y-1.5
        lg:hover:shadow-[0_16px_30px_rgba(78,42,18,0.2)]
        focus-visible:outline-2 focus-visible:outline-offset-4
        focus-visible:outline-[#5e3419]
        ${className}
      `}
    >
      <div className="flex h-full flex-col overflow-hidden rounded-[20.5px] bg-[#fbf6f0]">

        {/* Image */}
        <div className="relative aspect-[1/1.05] w-full overflow-hidden bg-[#e5d0b9]">

          <Image
            src={coach.image}
            alt={coach.name}
            fill
            sizes="(min-width:1280px) 18vw, (min-width:1024px) 22vw, (min-width:640px) 34vw, 66vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-[#1f0f05]/80 via-[#1f0f05]/30 to-transparent" />

          {/* Level */}
          <span
            className={`
              absolute left-2.5 top-2.5 inline-flex items-center
              gap-1 rounded-full px-2 py-0.75
              text-[9px] font-bold uppercase tracking-wide shadow-md
              ${levelStyle[coach.level] ?? "bg-white text-[#59391f]"}
            `}
          >
            <HugeiconsIcon
              icon={ChampionIcon}
              size={11}
              strokeWidth={2}
            />
            {coach.level}
          </span>

          {/* Experience */}
          <span className="absolute right-2.5 top-2.5 rounded-full bg-white/90 px-2 py-0.75 text-[10px] font-bold text-[#5e3419] shadow-md backdrop-blur">
            {coach.experience}
          </span>

          {/* Name and role */}
          <div className="absolute inset-x-0 bottom-0 px-3 pb-2.5">
            <h3 className="truncate text-[15px] font-bold tracking-tight text-white drop-shadow-md">
              {coach.name}
            </h3>

            <p className="truncate text-[10.5px] font-medium text-white/85">
              {coach.role}
            </p>
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-1 flex-col px-3 pb-3 pt-2.5">

          {/* Specialties */}
          <div className="flex flex-wrap gap-1">
            {visibleSpecialties.map((specialty) => (
              <span
                key={specialty}
                className="max-w-full truncate rounded-full bg-[#f2e3d2] px-2 py-0.75 text-[10px] font-medium text-[#59391f]"
              >
                {specialty}
              </span>
            ))}

            {extra > 0 && (
              <span className="rounded-full bg-[#5e3419]/10 px-2 py-0.75 text-[10px] font-semibold text-[#5e3419]">
                +{extra}
              </span>
            )}
          </div>

          {/* Achievement */}
          <div className="mt-2 flex items-center gap-1.5 text-[10.5px] text-[#65462f]">
            <HugeiconsIcon
              icon={Award01Icon}
              size={13}
              strokeWidth={2}
              className="shrink-0 text-[#a66a27]"
            />

            <span className="truncate">
              {coach.achievements[0]}
            </span>
          </div>

          {/* CTA */}
          <div className="mt-auto flex items-center justify-between border-t border-[#ecdcc9] pt-2.5">
            <span className="text-[11px] font-bold text-[#5e3419]">
              {ctaLabel}
            </span>

            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#5e3419] text-white transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#a66a27]">
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={14}
                strokeWidth={2.2}
              />
            </span>
          </div>

        </div>
      </div>
    </Link>
  );
};

/* ---------------------------------------
   Coach Showcase
--------------------------------------- */

export const CoachShowcase: React.FC<CoachShowcaseProps> = ({
  items = coachesData,

  layout = "grid",
  columns = 4,

  heading = "Meet Our Coaches",
  subheading = "Learn from experienced professionals.",
  description = "Train with experienced professionals who bring knowledge, dedication and proven expertise to every step of your journey.",

  showHeader = true,
  showStats = true,
  showViewAll = true,

  stats,

  ctaLabel = "View Profile",
  viewAllLabel = "Explore All Coaches",

  basePath = "/coaches",
  viewAllHref = "/coaches",

  className = "",
}) => {

  const defaultStats: CoachStat[] = [
    { value: `${items.length}`, label: "Expert Coaches" },
    { value: "30+", label: "Years Combined" },
    { value: "500+", label: "Clients Trained" },
  ];

  const displayStats = stats ?? defaultStats;

  const gridColumns: Record<CoachGridColumns, string> = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  };

  const containerClasses: Record<CoachLayoutMode, string> = {
    grid: `grid gap-6 ${gridColumns[columns]}`,

    scroll:
      "flex flex-nowrap gap-5 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",

    "mobile-scroll": `
      flex flex-nowrap gap-5 overflow-x-auto pb-4
      snap-x snap-mandatory
      [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
      md:grid md:overflow-visible md:pb-0 md:gap-6
      ${
        columns === 2
          ? "md:grid-cols-2"
          : columns === 4
            ? "md:grid-cols-2 lg:grid-cols-4"
            : "md:grid-cols-3"
      }
    `,
  };

  const cardWidthClasses: Record<CoachLayoutMode, string> = {
    grid: "w-full",

    scroll: "w-[285px] sm:w-[320px] shrink-0 snap-start",

    "mobile-scroll":
      "w-[285px] shrink-0 snap-start md:w-full",
  };

  return (
    <section
      className={`
        w-full bg-[#f2e3d2]
        px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14
        ${className}
      `}
    >
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        {showHeader && (
          <div className="mb-10 text-center">

            <div className="flex items-center justify-center gap-3.5">
              <span className="h-px w-8 bg-[#8C7A6B]/50 sm:w-12" />

              <h2 className="font-serif text-2xl font-bold tracking-tight text-[#2d180a] sm:text-3xl">
                {heading}
              </h2>

              <span className="h-px w-8 bg-[#8C7A6B]/50 sm:w-12" />
            </div>

            {subheading && (
              <p className="mx-auto mt-2 max-w-xl text-xs font-medium text-[#5C4F42] sm:text-sm">
                {subheading}
              </p>
            )}

            {description && (
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#65462f]">
                {description}
              </p>
            )}

            {/* Statistics */}
            {showStats && (
              <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-2">
                {displayStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#e3ceb7] bg-[#fbf6f0]/70 px-2 py-2.5 text-center"
                  >
                    <p className="text-lg font-bold leading-none text-[#5e3419]">
                      {stat.value}
                    </p>

                    <p className="mt-1 text-[10px] font-medium leading-tight text-[#65462f]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

          </div>
        )}

        {/* Cards */}
        <div className={containerClasses[layout]}>
          {items.map((coach) => (
            <CoachCard
              key={coach.id}
              coach={coach}
              basePath={basePath}
              ctaLabel={ctaLabel}
              className={cardWidthClasses[layout]}
            />
          ))}
        </div>

        {/* View All */}
        {showViewAll && (
          <div className="mt-8 flex justify-center">
            <Link
              href={viewAllHref}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#5e3419] px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_16px_rgba(66,34,13,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#42220d]"
            >
              {viewAllLabel}

              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={16}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        )}

      </div>
    </section>
  );
};

export default CoachShowcase;

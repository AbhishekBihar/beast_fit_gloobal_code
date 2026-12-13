
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  programs,
  type Program,
} from "@/components/programs/program-show-case-data";

export type LayoutMode = "grid" | "scroll" | "mobile-scroll";
export type GridColumns = 2 | 3 | 4;

interface ProgramCardProps {
  program: Program;
  ctaLabel?: string;
  basePath?: string;
  className?: string;
}

/**
 * Single Program Card
 */
export const ProgramCard: React.FC<ProgramCardProps> = ({
  program,
  ctaLabel = "Explore Program",
  basePath = "/programs",
  className = "",
}) => {
  // Show the first 2 highlights to keep card heights uniform
  const visibleHighlights = program.highlights.slice(0, 2);

  return (
    <article
      className={`group flex flex-col justify-between overflow-hidden rounded-[22px] bg-[#FAF6F0] shadow-[0_6px_24px_rgba(74,53,37,0.07)] ring-1 ring-[#E8DFD3] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(74,53,37,0.12)] ${className}`}
    >
      <div>
        {/* Top Image Container with Overlays */}
        <div className="relative h-52 w-full overflow-hidden bg-[#D8CFC2]">
          <Image
            src={program.image}
            alt={program.title}
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 290px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Subtle dark gradient for text readability */}
          <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/15 to-black/30" />

          {/* Top-Left Pill Badge */}
          <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 rounded-full bg-[#4A3525]/85 px-3.5 py-1 text-xs font-medium tracking-wide text-[#FAF6F0] backdrop-blur-sm">
            <HugeiconsIcon
              icon={program.icon}
              size={14}
              strokeWidth={2}
              className="text-[#E6D5C1]"
            />
            <span>{program.title}</span>
          </div>

          {/* Bottom-Left Category Label */}
          <span className="absolute bottom-3 left-4 text-xs font-semibold tracking-wider text-white/95 drop-shadow-sm">
            {program.category}
          </span>
        </div>

        {/* Card Content Body */}
        <div className="px-5 pt-4 pb-3">
          <h3 className="font-serif text-[21px] font-bold leading-snug text-[#2B2118]">
            {program.title}
          </h3>

          <ul className="mt-2.5 space-y-1.5 text-[13.5px] leading-relaxed text-[#4F4339]">
            {visibleHighlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5C4028]" />
                <span className="line-clamp-1">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Pill CTA Button */}
      <div className="px-5 pt-2 pb-5">
        <Link
          href={`${basePath.replace(/\/+$/, "")}/${program.slug}`}
          className="flex w-full items-center justify-center rounded-full bg-[#5C4028] px-5 py-2.5 text-sm font-medium text-[#FAF6F0] transition-colors duration-200 hover:bg-[#46301D] active:scale-[0.99]"
        >
          {ctaLabel}
        </Link>
      </div>
    </article>
  );
};

interface ProgramShowcaseProps {
  /** Pass a custom subset (e.g., related programs) or defaults to all programs */
  items?: readonly Program[];

  /**
   * - "grid": Single column on mobile, columns on desktop
   * - "scroll": Horizontal scrollable row on all devices
   * - "mobile-scroll": Horizontal scroll on mobile, grid on desktop
   */
  layout?: LayoutMode;

  /** Number of columns on desktop (2, 3, or 4) */
  columns?: GridColumns;

  /** Optional section header */
  heading?: string;
  subheading?: string;
  showHeader?: boolean;
  ctaLabel?: string;
  basePath?: string;
  className?: string;
}

export const ProgramShowcase: React.FC<ProgramShowcaseProps> = ({
  items = programs,
  layout = "grid",
  columns = 3,
  heading = "Featured Programs",
  subheading = "Designed to align your body, mind for a healthier, happier you.",
  showHeader = true,
  ctaLabel = "Explore Program",
  basePath = "/programs",
  className = "",
}) => {
  // Desktop grid column mappings
  const gridColClasses: Record<GridColumns, string> = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  };

  // Layout container classes
  const containerClasses: Record<LayoutMode, string> = {
    grid: `grid gap-6 ${gridColClasses[columns]}`,

    scroll:
      "flex flex-nowrap gap-5 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",

    "mobile-scroll": `flex flex-nowrap gap-5 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:overflow-visible md:pb-0 md:gap-6 ${
      columns === 2
        ? "md:grid-cols-2"
        : columns === 4
          ? "md:grid-cols-2 lg:grid-cols-4"
          : "md:grid-cols-3"
    }`,
  };

  // Card width adjustments for horizontal scrolling
  const cardScrollClasses: Record<LayoutMode, string> = {
    grid: "w-full",
    scroll: "w-[290px] sm:w-[320px] shrink-0 snap-start",
    "mobile-scroll": "w-[285px] shrink-0 snap-start md:w-full",
  };

  return (
    <section
      className={`w-full bg-[#f2e3d2] py-14 px-4 sm:px-6 lg:px-8 ${className}`}
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Header */}
        {showHeader && (
          <div className="mb-10 text-center">
            <div className="flex items-center justify-center gap-3.5">
              <span className="h-px w-8 bg-[#8C7A6B]/50 sm:w-12" />

              <h2 className="font-serif text-2xl font-bold tracking-tight text-[#2B2118] sm:text-3xl">
                {heading}
              </h2>

              <span className="h-px w-8 bg-[#8C7A6B]/50 sm:w-12" />
            </div>

            {subheading && (
              <p className="mx-auto mt-2 max-w-xl text-xs font-medium text-[#5C4F42] sm:text-sm">
                {subheading}
              </p>
            )}
          </div>
        )}

        {/* Cards Grid / Carousel */}
        <div className={containerClasses[layout]}>
          {items.map((program) => (
            <ProgramCard
              key={program.slug}
              program={program}
              ctaLabel={ctaLabel}
              basePath={basePath}
              className={cardScrollClasses[layout]}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

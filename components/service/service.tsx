"use client";

import React, { useMemo, useState } from "react";

import {
  CATEGORIES,
  WELLNESS_SERVICES,
  type ServiceCategory,
  type WellnessService,
} from "./services-data";

/* ---------------------------------------
   Types
--------------------------------------- */

export type ServiceLayoutMode =
  | "bento"
  | "grid"
  | "scroll"
  | "mobile-scroll";

export type ServiceGridColumns = 2 | 3 | 4;

interface WellnessServicesProps {
  items?: readonly WellnessService[];

  layout?: ServiceLayoutMode;
  columns?: ServiceGridColumns;

  categories?: readonly ServiceCategory[];

  heading?: string;
  description?: string;

  showHeader?: boolean;
  showCategories?: boolean;

  defaultCategory?: ServiceCategory;

  className?: string;
}

interface ServiceCardProps {
  service: WellnessService;
  className?: string;
  /** Used for the staggered entrance animation */
  index?: number;
}

/* ---------------------------------------
   Icons
--------------------------------------- */

const ServiceIcon: React.FC<{
  type?: WellnessService["iconType"];
}> = ({ type }) => {
  if (!type) return null;

  const iconClass =
    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5DCCD] bg-[#EFE7DA] text-[#5C4E3C] " +
    "transition-all duration-300 ease-out " +
    "group-hover:scale-110 group-hover:-rotate-6 group-hover:border-[#5C4E3C] group-hover:bg-[#5C4E3C] group-hover:text-[#FBF8F3]";

  return (
    <div className={iconClass}>
      {type === "utensils" && (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v20" />
          <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
        </svg>
      )}

      {type === "runner" && (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="13" cy="4" r="2" />
          <path d="m10 10 3-2 4 3 3-1" />
          <path d="m13 8-2 5 4 3v5" />
          <path d="m11 13-4 2-3-1" />
        </svg>
      )}

      {type === "scales" && (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
          <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
          <path d="M7 21h10" />
          <path d="M12 3v18" />
          <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
        </svg>
      )}

      {type === "bicep" && (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6.5 14.5 4 17l3 3 2.5-2.5" />
          <path d="M17 11a4 4 0 0 0-7.5-1.8L7 12l4 4 2.8-2.5A4 4 0 0 0 17 11Z" />
          <path d="M14 7a3 3 0 0 1 6 0c0 2-1.5 3.5-3 4.5" />
        </svg>
      )}

      {type === "heart" && (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      )}

      {type === "butterfly" && (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 6v12" />
          <path d="M12 8c-2.5-3-7-3.5-8.5-1S4.5 12 12 12" />
          <path d="M12 12c-7.5 0-9.5 3.5-8 6s6 1.5 8-1.5" />
          <path d="M12 8c2.5-3 7-3.5 8.5-1S19.5 12 12 12" />
          <path d="M12 12c7.5 0 9.5 3.5 8 6s-6 1.5-8-1.5" />
        </svg>
      )}

      {type === "droplet" && (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      )}

      {type === "sparkles" && (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
        </svg>
      )}

      {type === "calendar" && (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="18" height="18" x="3" y="4" rx="2" />
          <path d="M16 2v4" />
          <path d="M8 2v4" />
          <path d="M3 10h18" />
        </svg>
      )}

      {type === "users" && (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )}

      {type === "message" && (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      )}

      {type === "award" && (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      )}

      {type === "flame" && (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
        </svg>
      )}
    </div>
  );
};

/* ---------------------------------------
   Service Card (hover + entrance effects)
--------------------------------------- */

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  className = "",
  index = 0,
}) => {
  const pillItems =
    service.tags && service.tags.length > 0
      ? service.tags
      : [service.category];

  return (
    <article
      style={{ animationDelay: `${Math.min(index, 12) * 50}ms` }}
      className={`
        group relative flex h-full flex-col justify-between overflow-hidden
        rounded-xl border border-[#DFD5C7] bg-[#FBF8F3] p-5
        shadow-[0_1px_2px_rgba(44,36,27,0.03)]
        transition-all duration-300 ease-out
        motion-safe:animate-[card-in_0.5s_ease-out_backwards]
        hover:-translate-y-1 hover:border-[#C9B79C]
        hover:shadow-[0_14px_30px_-10px_rgba(44,36,27,0.22)]
        ${className}
      `}
    >
      {/* Accent line that draws in on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-0.75 origin-left scale-x-0 bg-linear-to-r from-[#B8935A] to-[#E3CC9F] transition-transform duration-500 ease-out group-hover:scale-x-100"
      />

      {/* Soft corner glow */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#E3CC9F]/0 blur-2xl transition-colors duration-500 group-hover:bg-[#E3CC9F]/40"
      />

      <div className="relative">
        {/* Top Icon */}
        {service.iconType && (
          <div className="mb-3.5">
            <ServiceIcon type={service.iconType} />
          </div>
        )}

        {/* Title & Description */}
        <h3 className="font-serif text-[16px] font-bold leading-snug tracking-tight text-[#2C241B] transition-colors duration-300 group-hover:text-[#7A5A2E]">
          {service.title}
        </h3>

        {service.subtitle && (
          <p className="mt-2 text-xs leading-relaxed text-[#6B5E50] transition-colors duration-300 group-hover:text-[#4A3F33]">
            {service.subtitle}
          </p>
        )}
      </div>

      {/* Static Pills */}
      <div className="relative mt-4 flex flex-wrap gap-1.5">
        {pillItems.map((tag) => (
          <span
            key={tag}
            className="inline-block rounded-md bg-[#EFE8DC] px-2 py-0.5 text-[10.5px] font-medium text-[#5C4E3C] transition-colors duration-300 group-hover:bg-[#E6DAC5]"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
};

/* ---------------------------------------
   Bento Grid Configuration
--------------------------------------- */

const BENTO_ROWS = [
  {
    row: 1,
    className: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  },
  {
    row: 2,
    className: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5",
  },
  {
    row: 3,
    className: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-6",
  },
  {
    row: 4,
    className: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
  },
  {
    row: 5,
    className: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
  },
] as const;

const COL_SPAN_CLASSES: Record<1 | 2 | 3, string> = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
};

/* ---------------------------------------
   Wellness Services Showcase
--------------------------------------- */

export const WellnessServices: React.FC<WellnessServicesProps> = ({
  items = WELLNESS_SERVICES,

  layout = "grid",
  columns = 4,

  categories = CATEGORIES,

  heading = "Our Comprehensive Wellness Services",
  description,

  showHeader = true,
  showCategories = true,

  defaultCategory = "All Plans",

  className = "",
}) => {
  const [activeCategory, setActiveCategory] =
    useState<ServiceCategory>(defaultCategory);

  /* Filter Services */
  const filteredServices = useMemo(() => {
    if (activeCategory === "All Plans") {
      return items;
    }

    return items.filter(
      (service) => service.category === activeCategory
    );
  }, [items, activeCategory]);

  /* Grid Columns */
  const gridColumns: Record<ServiceGridColumns, string> = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  };

  /* Container Layouts */
  const containerClasses: Record<ServiceLayoutMode, string> = {
    bento: "flex flex-col gap-4",

    grid: `grid gap-4 ${gridColumns[columns]}`,

    scroll:
      "flex flex-nowrap gap-4 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",

    "mobile-scroll": `
      flex flex-nowrap gap-4 overflow-x-auto pb-4
      snap-x snap-mandatory
      [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
      md:grid md:overflow-visible md:pb-0
      md:gap-5 ${gridColumns[columns]}
    `,
  };

  /* Card Widths */
  const cardWidthClasses: Record<ServiceLayoutMode, string> = {
    bento: "w-full",
    grid: "w-full",
    scroll: "w-[285px] shrink-0 snap-start sm:w-[320px]",
    "mobile-scroll": "w-[285px] shrink-0 snap-start md:w-full",
  };

  /* Render Individual Card */
  const renderCard = (
    service: WellnessService,
    extraClass = "",
    index = 0
  ) => (
    <ServiceCard
      key={service.id}
      service={service}
      className={extraClass}
      index={index}
    />
  );

  /* Render Bento Rows */
  const renderBentoRows = () => {
    let runningIndex = 0;

    return BENTO_ROWS.map(({ row, className: rowClass }) => {
      const rowItems = filteredServices.filter(
        (service) => service.row === row
      );

      if (rowItems.length === 0) return null;

      return (
        <div
          key={row}
          className={`grid gap-4 ${rowClass}`}
        >
          {rowItems.map((service) => (
            <div
              key={service.id}
              className={
                service.colSpan ? COL_SPAN_CLASSES[service.colSpan] : ""
              }
            >
              {renderCard(service, "", runningIndex++)}
            </div>
          ))}
        </div>
      );
    });
  };

  /* Render Services */
  const renderServices = () => {
    if (layout === "bento" && activeCategory === "All Plans") {
      return renderBentoRows();
    }

    if (layout === "bento" || layout === "grid") {
      return (
        <div className={containerClasses.grid}>
          {filteredServices.map((service, i) =>
            renderCard(service, "", i)
          )}
        </div>
      );
    }

    return (
      <div className={containerClasses[layout]}>
        {filteredServices.map((service, i) =>
          renderCard(service, cardWidthClasses[layout], i)
        )}
      </div>
    );
  };

  return (
    <section
      className={`
        min-h-screen w-full bg-[#F7F1E5]
        px-4 py-12 text-[#2C241B]
        sm:px-8 lg:px-12
        ${className}
      `}
    >
      {/* Keyframes for card entrance (or move to global CSS / tailwind.config) */}
      <style>{`
        @keyframes card-in {
          from { opacity: 0; transform: translateY(14px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>

      <div className="mx-auto max-w-350">
        {/* Section Header */}
        {showHeader && (
          <div className="mb-8 text-center">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-[#251E16] sm:text-4xl">
              {heading}
            </h1>

            {description && (
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#6B5E50]">
                {description}
              </p>
            )}
          </div>
        )}

        {/* Centered Category Filter Bar */}
        {showCategories && (
          <nav
            aria-label="Service categories"
            className="mb-8 flex flex-wrap items-center justify-center gap-2 overflow-x-auto pb-1"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`
                    whitespace-nowrap rounded-md px-3.5 py-1.5
                    text-xs font-semibold transition-all duration-200 active:scale-95 sm:text-sm
                    ${
                      isActive
                        ? "border border-[#DFD5C7] bg-[#EFE7DA] text-[#251E16] shadow-sm"
                        : "text-[#5C4E3C] hover:-translate-y-0.5 hover:bg-[#EFE8DC] hover:text-[#251E16]"
                    }
                  `}
                >
                  {category}
                </button>
              );
            })}
          </nav>
        )}

        {/* Services (key replays the entrance animation on tab change) */}
        <div key={activeCategory} className="min-w-0 w-full">
          {filteredServices.length > 0 ? (
            renderServices()
          ) : (
            <div className="rounded-xl border border-[#DFD5C7] bg-[#FBF8F3] px-5 py-12 text-center">
              <p className="font-serif text-lg font-bold text-[#2C241B]">
                No services found
              </p>

              <p className="mt-2 text-sm text-[#6B5E50]">
                There are currently no services in this category.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default WellnessServices;

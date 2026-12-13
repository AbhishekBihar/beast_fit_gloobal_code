"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ChampionIcon,
  CheckmarkCircle02Icon,
  Certificate01Icon,
  Time02Icon,
  Calendar03Icon,
  Dumbbell01Icon,
} from "@hugeicons/core-free-icons";
import { Coach } from "./coaches";

interface CoachDetailViewProps {
  coach: Coach;
  /** Where the Back button goes */
  backHref?: string;
  backLabel?: string;
  /** Optional rating data. Hidden when not provided. */
  rating?: number;
  ratingCount?: number;
  onBook?: () => void;
}

const Star: React.FC<{ fill: number }> = ({ fill }) => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
    <defs>
      <linearGradient id={`s-${fill}`}>
        <stop offset={`${fill * 100}%`} stopColor="#b87324" />
        <stop offset={`${fill * 100}%`} stopColor="#e3ceb7" />
      </linearGradient>
    </defs>
    <path
      fill={`url(#s-${fill})`}
      d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"
    />
  </svg>
);

const BookButton: React.FC<{
  firstName: string;
  onClick?: () => void;
  compact?: boolean;
}> = ({ firstName, onClick, compact = false }) => (
  <button
    type="button"
    onClick={onClick}
    className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-b from-[#6b3a1c] to-[#42220d] px-5 py-3.5 text-sm font-semibold text-[#fdf8f3] shadow-[0_12px_24px_-10px_rgba(66,34,13,0.6)] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e3419]"
  >
    <HugeiconsIcon icon={Calendar03Icon} size={18} strokeWidth={2.2} />
    <span className="truncate">
      Book a Session{compact ? "" : ` with ${firstName}`}
    </span>
    {!compact && (
      <HugeiconsIcon
        icon={ArrowRight01Icon}
        size={18}
        strokeWidth={2.4}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    )}
  </button>
);

const Card: React.FC<{
  title: string;
  icon?: typeof ChampionIcon;
  children: React.ReactNode;
  className?: string;
}> = ({ title, icon, children, className = "" }) => (
  <section
    className={`rounded-3xl border border-[#e5d1bc] bg-[#fbf6f0] p-5 sm:p-6 ${className}`}
  >
    <h2 className="mb-4 flex items-center gap-2.5 text-base font-bold text-[#2d180a]">
      {icon && (
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f2e3d2] text-[#6b3918]">
          <HugeiconsIcon icon={icon} size={17} strokeWidth={2} />
        </span>
      )}
      {title}
    </h2>
    {children}
  </section>
);

export default function CoachDetailView({
  coach,
  backHref = "/coaches",
  backLabel = "Back to Coaches",
  rating,
  ratingCount,
  onBook,
}: CoachDetailViewProps) {
  const firstName = coach.name.split(" ")[0];

  const stats = [
    { label: "Experience", value: coach.experience, icon: Time02Icon },
    { label: "Level", value: coach.level, icon: ChampionIcon },
    {
      label: "Specialties",
      value: `${coach.specialties.length}`,
      icon: Dumbbell01Icon,
    },
    {
      label: "Certifications",
      value: `${coach.certifications.length}`,
      icon: Certificate01Icon,
    },
  ];

  return (
    <section className="relative w-full bg-[#f7efe6] px-4 pb-28 pt-6 sm:px-6 sm:pt-8 lg:px-8 lg:pb-16 lg:pt-10">
      <style>{`
        @keyframes cd-rise {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .cd-rise { animation: cd-rise .7s cubic-bezier(.22,1,.36,1) both; }
        @media (prefers-reduced-motion: reduce) { .cd-rise { animation: none; } }
      `}</style>

      <div className="relative mx-auto max-w-6xl">
        {/* Back */}
        <Link
          href={backHref}
          className="group mb-5 inline-flex items-center gap-1.5 rounded-full border border-[#dfc7ad] bg-[#fbf6f0] py-2 pl-3 pr-4 text-xs font-semibold text-[#5e3419] transition-all duration-300 hover:border-[#5e3419] hover:bg-[#5e3419] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e3419]"
        >
          <HugeiconsIcon
            icon={ArrowLeft01Icon}
            size={16}
            strokeWidth={2.4}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          {backLabel}
        </Link>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
          {/* ───── Left: portrait + booking (sticky on desktop) ───── */}
          <aside className="cd-rise lg:sticky lg:top-8 lg:col-span-5">
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-[28px] border-[3px] border-white/70 bg-linear-to-br from-[#e5d0b9] to-[#d9b48a] shadow-[0_28px_60px_-24px_rgba(66,34,13,0.55)]">
              <Image
                src={coach.image}
                alt={coach.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#1f0f05]/85 via-[#1f0f05]/30 to-transparent" />

              <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#2d180a] px-3 py-1.5 text-[10px] font-bold text-[#f5d9a8] shadow-md">
                <HugeiconsIcon icon={ChampionIcon} size={12} strokeWidth={2} />
                {coach.level}
              </span>

              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-sm font-medium text-white/85">{coach.role}</p>
                <p className="mt-0.5 font-serif text-3xl font-bold leading-tight text-white drop-shadow">
                  {coach.name}
                </p>
                {rating !== undefined && (
                  <div className="mt-2 flex items-center gap-2 text-white">
                    <span className="flex">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          fill={Math.min(1, Math.max(0, rating - (i - 1)))}
                        />
                      ))}
                    </span>
                    <span className="text-xs font-semibold">
                      {rating.toFixed(1)}
                      {ratingCount !== undefined && (
                        <span className="font-normal text-white/80">
                          {" "}
                          ({ratingCount} {ratingCount === 1 ? "rating" : "ratings"})
                        </span>
                      )}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Desktop actions */}
            <div className="mt-4 hidden rounded-3xl border border-[#e5d1bc] bg-[#fbf6f0] p-4 lg:block">
              <BookButton firstName={firstName} onClick={onBook} />
            </div>
          </aside>

          {/* ───── Right: details ───── */}
          <div
            className="cd-rise flex flex-col gap-4 lg:col-span-7"
            style={{ animationDelay: "0.1s" }}
          >
            {/* Heading */}
            <header>
              <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-[#2d180a] sm:text-4xl lg:text-5xl">
                {coach.name}
              </h1>
              <p className="mt-2 text-sm font-semibold text-[#a66a27] sm:text-base">
                {coach.role}
              </p>
            </header>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-[#e5d1bc] bg-[#fbf6f0] p-3.5"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f2e3d2] text-[#8c5a32]">
                    <HugeiconsIcon icon={s.icon} size={18} strokeWidth={2} />
                  </span>
                  <p className="mt-2.5 text-[11px] font-medium text-[#7a5840]">
                    {s.label}
                  </p>
                  <p className="text-sm font-bold leading-tight text-[#2d180a]">
                    {s.value}
                  </p>
                </div>
              ))}
            </div>

            {/* About */}
            <Card title="About">
              <p className="max-w-prose font-serif text-[15px] leading-7 text-[#4f3320] sm:text-base">
                {coach.bio}
              </p>
            </Card>

            {/* Specialties */}
            <Card title="Specialties" icon={Dumbbell01Icon}>
              <div className="flex flex-wrap gap-2">
                {coach.specialties.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#dfc7ad] bg-[#f2e3d2] px-4 py-2 text-xs font-semibold text-[#3d2210]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Card>

            {/* Achievements + Certifications */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Card title="Achievements">
                <ul className="space-y-3">
                  {coach.achievements.map((a) => (
                    <li
                      key={a}
                      className="flex items-start gap-2.5 text-[13px] leading-snug text-[#4f3320]"
                    >
                      <HugeiconsIcon
                        icon={CheckmarkCircle02Icon}
                        size={18}
                        className="mt-px shrink-0 text-[#b87324]"
                      />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card title="Certifications">
                <ul className="space-y-3">
                  {coach.certifications.map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-2.5 text-[13px] leading-snug text-[#4f3320]"
                    >
                      <HugeiconsIcon
                        icon={Certificate01Icon}
                        size={18}
                        className="mt-px shrink-0 text-[#5e3419]"
                      />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky action bar: buttons are always visible */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#e5d1bc] bg-[#fbf6f0]/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-2">
          <BookButton firstName={firstName} onClick={onBook} compact />
        </div>
      </div>
    </section>
  );
}
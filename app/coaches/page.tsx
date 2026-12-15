import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import {
  CheckmarkCircle02Icon,
  UserGroupIcon,
  Dumbbell01Icon,
  AppleIcon,
  Activity01Icon,
  Compass01Icon,
  SparklesIcon,
} from "@hugeicons/core-free-icons";

import CommonHeroSection from "@/components/common/common-hero-section/common-hero-section";
import { pageMetadata } from "@/lib/seo";
import { coachesData } from "@/components/coach-section/coaches";

export const metadata = pageMetadata("Meet Our Fitness & Nutrition Coaches", "Meet the Beast Fit Global coaching team and learn about their fitness, strength, mobility and nutrition specialties.", "/coaches");

const teamStats = [
  {
    value: "20+",
    label: "Dedicated Coaches",
    detail: "Fitness, nutrition, and habit specialists",
  },
  {
    value: "360°",
    label: "Integrated Support",
    detail: "Training, nourishment, and recovery aligned",
  },
  {
    value: "1-on-1",
    label: "Personalized Matching",
    detail: "Paired to your goals, routine, and pace",
  },
];

const coachingPillars = [
  {
    number: "01",
    title: "Strength & Conditioning",
    icon: Dumbbell01Icon,
    summary:
      "Progressive training programs designed to build muscle, power, and work capacity safely across all fitness levels.",
    focusPoints: [
      "Form progression and injury-aware programming",
      "Home, gym, and hybrid training formats",
      "Structured phases for steady strength gains",
    ],
  },
  {
    number: "02",
    title: "Fat Loss & Body Recomposition",
    icon: Activity01Icon,
    summary:
      "Sustainable routines that pair smart resistance training and daily movement with realistic energy balance.",
    focusPoints: [
      "Non-crash approaches that protect lean mass",
      "Weekly progress reviews and plateau adjustments",
      "Practical routines built for busy schedules",
    ],
  },
  {
    number: "03",
    title: "Nutrition & Metabolic Balance",
    icon: AppleIcon,
    summary:
      "Personalized, culturally adaptable meal guidance focused on long-term adherence rather than rigid restrictions.",
    focusPoints: [
      "Goal-aligned protein, macro, and meal structure",
      "Support for lifestyle and metabolic wellness",
      "Sustainable habits that fit real social life",
    ],
  },
  {
    number: "04",
    title: "Mobility, Recovery & Consistency",
    icon: Compass01Icon,
    summary:
      "Ongoing accountability, recovery habits, and mindset support so results last well beyond the first few weeks.",
    focusPoints: [
      "Movement quality, joint care, and recovery pacing",
      "Clear habit systems for travel and busy weeks",
      "Regular check-ins to keep momentum high",
    ],
  },
];

const matchingSteps = [
  {
    step: "Step 01",
    title: "Understand Your Starting Point",
    description:
      "We look at your fitness history, daily schedule, food preferences, and health goals before building anything.",
  },
  {
    step: "Step 02",
    title: "Align the Right Coaching Expertise",
    description:
      "You are paired within our 20+ coach network based on the exact blend of training and nutrition guidance you need.",
  },
  {
    step: "Step 03",
    title: "Evolve Through Ongoing Check-Ins",
    description:
      "Your workouts and nutrition adapt as your body responds, ensuring steady progress without burnout.",
  },
];

const teamAdvantages = [
  "Shared coaching standards backed by 20+ experienced professionals",
  "Tailored guidance built around your routine—never copy-paste templates",
  "Consistent accountability and timely plan adjustments as you progress",
  "Balanced focus on physical strength, nourishment, and daily habits",
];

export default function AllCoaches() {
  return (
    <main className="w-full bg-[#f2e3d2] text-[#2d180a]">
      {/* Hero (No Button) */}
      <CommonHeroSection
        name="Beast Fit Global Coaching"
        title="20+ Experienced Coaches, Unified Around Your Transformation"
        description="A multidisciplinary coaching collective bringing structured training, practical nutrition, and steady accountability to every stage of your fitness journey."
        image="/hero-section-02.png"
        imageAlt="Beast Fit Global 20+ fitness and nutrition coaching team"
      />

      {/* Coaches Collective Section */}
      <section className="px-5 py-16 md:px-10 md:py-24 lg:px-20">
        <div className="mx-auto max-w-6xl space-y-20 md:space-y-28">
          {/* Team Collective Overview + Stats */}
          <div className="overflow-hidden rounded-3xl border border-[#d8bfa8] bg-[#faf1e8] shadow-sm">
            <div className="grid gap-8 p-6 md:p-10 lg:grid-cols-12 lg:items-center lg:p-12">
              <div className="space-y-5 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#743d1d] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#faf1e8]">
                  <HugeiconsIcon
                    icon={SparklesIcon}
                    size={15}
                    strokeWidth={2}
                  />
                  <span>The 20+ Coach Collective</span>
                </div>

                <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#2c1d13] md:text-4xl">
                  Collaborative Expertise, Tailored to the Individual
                </h2>

                <p className="text-sm leading-7 text-[#6e5442] md:text-base">
                  Instead of leaving you to guess which profile fits best, our
                  20+ fitness and nutrition coaches operate as one connected
                  team. You benefit from shared methodologies, specialized
                  disciplines, and personal guidance matched to your exact
                  goals.
                </p>
              </div>

              <div className="space-y-3.5 rounded-2xl border border-[#d8bfa8] bg-[#f2e3d2]/65 p-6 lg:col-span-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#925c39]">
                  <HugeiconsIcon
                    icon={UserGroupIcon}
                    size={17}
                    strokeWidth={2}
                  />
                  <span>Why Our Team Model Works</span>
                </div>

                <ul className="space-y-3 pt-1">
                  {teamAdvantages.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-6 text-[#3b1e0e]"
                    >
                      <HugeiconsIcon
                        icon={CheckmarkCircle02Icon}
                        size={18}
                        strokeWidth={2}
                        className="mt-0.5 shrink-0 text-[#743d1d]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Stat Strip */}
            <div className="grid divide-y divide-[#d8bfa8] border-t border-[#d8bfa8] bg-[#f6eadc] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {teamStats.map((stat) => (
                <div key={stat.label} className="px-6 py-6 md:px-8">
                  <p className="text-3xl font-bold tracking-tight text-[#743d1d] md:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#2c1d13]">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#6e5442]">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Specialty Pillars */}
          <div className="space-y-10">
            <div className="mx-auto max-w-2xl space-y-3 text-center">
              
              <h2 className="text-3xl font-semibold tracking-tight text-[#2c1d13] md:text-4xl">
                Core Areas Our 20+ Coaches Cover
              </h2>
              <p className="text-sm leading-7 text-[#6e5442] md:text-base">
                Every member receives well-rounded guidance across strength,
                body composition, nourishment, and long-term habit consistency.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {coachingPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="group rounded-3xl border border-[#d8bfa8] bg-[#faf1e8] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#b99372] hover:shadow-md md:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#743d1d] text-[#faf1e8] transition-transform duration-300 group-hover:scale-105">
                        <HugeiconsIcon
                          icon={pillar.icon}
                          size={22}
                          strokeWidth={2}
                        />
                      </div>
                      <h3 className="text-xl font-semibold text-[#2c1d13]">
                        {pillar.title}
                      </h3>
                    </div>

                    <span className="text-xs font-bold tracking-widest text-[#925c39]">
                      {pillar.number}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-[#6e5442] md:text-base">
                    {pillar.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#e6d2be] pt-5">
                    {pillar.focusPoints.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-6 text-[#3b1e0e]"
                      >
                        <HugeiconsIcon
                          icon={CheckmarkCircle02Icon}
                          size={18}
                          strokeWidth={2}
                          className="mt-0.5 shrink-0 text-[#743d1d]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* How Coach Matching Works */}
          <div className="space-y-10">
            <div className="mx-auto max-w-2xl space-y-3 text-center">
              
              <h2 className="text-3xl font-semibold tracking-tight text-[#2c1d13] md:text-4xl">
                How We Pair You With the Right Guidance
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {matchingSteps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-3xl border border-[#d8bfa8] bg-[#faf1e8] p-6 md:p-8"
                >
                  <span className="inline-flex rounded-full bg-[#ead4bd] px-3.5 py-1 text-xs font-semibold text-[#743d1d]">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-[#2c1d13]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-[#6e5442]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <section aria-labelledby="coach-profiles-heading" className="space-y-6">
            <div className="mx-auto max-w-2xl space-y-3 text-center">
              <h2 id="coach-profiles-heading" className="text-3xl font-semibold tracking-tight text-[#2c1d13] md:text-4xl">
                Individual Coach Profiles
              </h2>
              <p className="text-sm leading-7 text-[#6e5442] md:text-base">
                Explore the coaches currently featured on our website and their areas of focus.
              </p>
            </div>
            <ul className="mx-auto grid max-w-5xl gap-3 sm:grid-cols-2">
              {coachesData.map((coach) => (
                <li key={coach.slug}>
                  <Link
                    href={`/coaches/${coach.slug}`}
                    className="flex h-full flex-col rounded-2xl border border-[#d8bfa8] bg-[#faf1e8] p-5 transition-colors hover:border-[#925c39]"
                  >
                    <span className="font-semibold text-[#2c1d13]">{coach.name}</span>
                    <span className="mt-1 text-sm text-[#6e5442]">{coach.role}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Closing Banner */}
          <div className="rounded-3xl bg-[#743d1d] px-6 py-12 text-center text-[#faf1e8] shadow-sm md:px-12 md:py-16">
           
            <h2 className="mx-auto mt-4 max-w-2xl text-2xl font-semibold tracking-tight md:text-4xl">
              Ready to Train With the Right Coach for Your Goal?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#f2e3d2] md:text-base">
              Share your fitness background, schedule, and primary goal—our
              team will align your plan and coaching support around what works
              sustainably for you.
            </p>
            <div className="mt-8">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#faf1e8] px-8 py-3.5 text-sm font-semibold text-[#2c1d13] shadow-sm transition hover:bg-[#f2e3d2]"
              >
                Get Matched With Our Team
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

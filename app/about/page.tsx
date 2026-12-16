import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, pageSchema, breadcrumbSchema } from "@/lib/json-ld";

export const metadata = pageMetadata("About Our Fitness & Wellness Team", "Learn about Beast Fit Global, our Delhi-based fitness and wellness team, coaching approach, and online support across India and worldwide.", "/about");

export function AboutPageSchema() {
  return <JsonLd data={[pageSchema("AboutPage", "/about", "About BEAST FIT GLOBAL", "Learn about our fitness and wellness coaching approach."), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])]} />;
}
import type { ReactNode } from "react";

import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";

import OurImpact from "@/components/impact/our-impact";

import aboutUs, { type Differentiator } from "./about";

const mindBodyPillars = [
  "Personalized Fitness & Nutrition",
  "Expert Coaching & Guidance",
  "Sustainable Lifestyle Habits",
  "Physical & Mental Well-being",
  "Consistency & Progress Tracking",
  "Holistic Health Transformation",
];

function StoryImage({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl border border-[#D8BFA8] bg-[#FAF1E8]">
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-contain object-center p-3"
      />
    </div>
  );
}

function SectionHeading({
  children,
  level = 2,
}: {
  children: ReactNode;
  level?: 1 | 2;
}) {
  const className = "text-3xl font-semibold leading-tight tracking-tight text-[#2C1D13] md:text-4xl";
  return level === 1 ? <h1 className={className}>{children}</h1> : <h2 className={className}>{children}</h2>;
}

function SectionText({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <p className="text-sm leading-7 text-[#6E5442] md:text-base">
      {children}
    </p>
  );
}

function TeamStrengthCard() {
  const { teamOverview } = aboutUs;

  return (
    <div className="rounded-3xl border border-[#D8BFA8] bg-[#FAF1E8] p-6 shadow-sm md:p-10">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex rounded-full bg-[#EAD4BD] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#743D1D]">
              {teamOverview.badge}
            </span>

            <span className="inline-flex rounded-full border border-[#D8BFA8] bg-white/70 px-3.5 py-1 text-xs font-semibold text-[#2C1D13]">
              {teamOverview.coachCountLabel}
            </span>
          </div>

          <h3 className="text-2xl font-semibold text-[#2C1D13] md:text-3xl">
            {teamOverview.title}
          </h3>

          <p className="text-sm leading-7 text-[#6E5442] md:text-base">
            {teamOverview.summary}
          </p>

          <div className="grid gap-3 pt-1 sm:grid-cols-2">
            {teamOverview.highlights.map((highlight) => (
              <div
                key={highlight}
                className="flex items-start gap-2.5 rounded-2xl border border-[#E6D2BE] bg-white/60 p-3.5"
              >
                <HugeiconsIcon
                  icon={CheckmarkCircle02Icon}
                  size={18}
                  strokeWidth={2}
                  className="mt-0.5 shrink-0 text-[#743D1D]"
                />
                <span className="text-sm leading-6 text-[#3B1E0E]">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#D8BFA8] bg-[#F2E3D2]/60 p-6 lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#925C39]">
            Collective Specialties
          </p>

          <h4 className="mt-2 text-lg font-semibold text-[#2C1D13]">
            What Our ~20 Coaches Cover Together
          </h4>

          <ul className="mt-4 space-y-3">
            {teamOverview.disciplines.map((discipline) => (
              <li
                key={discipline}
                className="flex items-start gap-2.5 text-sm leading-6 text-[#6E5442]"
              >
                <HugeiconsIcon
                  icon={CheckmarkCircle02Icon}
                  size={18}
                  strokeWidth={2}
                  className="mt-0.5 shrink-0 text-[#743D1D]"
                />
                <span>{discipline}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function StoryApproachSection() {
  return (
    <main>
    <section className="overflow-hidden bg-[#F2E3D2] px-5 py-14 text-[#2C1D13] md:px-10 md:py-20 lg:px-20">
      <AboutPageSchema />
      <div className="mx-auto max-w-6xl space-y-20 md:space-y-28">
        {/* Our Story */}
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
          <div className="rounded-3xl bg-[#FAF1E8] p-3 shadow-sm md:p-4">
            <StoryImage
              src="/about-01.png"
              priority
              alt="Beast Fit Global fitness and wellness team"
            />
          </div>

          <div className="space-y-5">
            <SectionHeading level={1}>
              About Beast Fit Global
              <br />
              Our Story &amp; Mission
            </SectionHeading>

            <SectionText>{aboutUs.company.description}</SectionText>

            <SectionText>{aboutUs.journey.description}</SectionText>

            <SectionText>{aboutUs.journey.beliefs}</SectionText>

            <div className="border-l-4 border-[#925C39] py-2 pl-4">
              <p className="text-base font-semibold leading-7 text-[#743D1D]">
                {aboutUs.journey.goal}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {aboutUs.globalReach.coverage.map((item: string) => (
                <span
                  key={item}
                  className="rounded-full border border-[#D8BFA8] bg-[#FAF1E8] px-4 py-2 text-xs font-semibold text-[#743D1D]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Holistic Approach */}
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
          <div className="order-2 space-y-5 md:order-1">
            <SectionHeading>
              Holistic Mind-Body
              <br />
              Approach
            </SectionHeading>

            <SectionText>{aboutUs.philosophy.description}</SectionText>

            <SectionText>
              At Beast Fit Global, we believe fitness is much more than
              workouts and diet charts. It is about transforming the way you
              live, feel and think.
            </SectionText>

            <ul className="space-y-3 pt-2">
              {mindBodyPillars.map((pillar: string) => (
                <li
                  key={pillar}
                  className="flex items-center gap-3 text-sm font-medium text-[#3B1E0E] md:text-base"
                >
                  <HugeiconsIcon
                    icon={CheckmarkCircle02Icon}
                    size={20}
                    strokeWidth={2}
                    className="shrink-0 text-[#743D1D]"
                  />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 rounded-3xl bg-[#FAF1E8] p-3 shadow-sm md:order-2 md:p-4">
            <StoryImage
              src="/about-02.png"
              alt="Fitness coaching and personalized wellness guidance"
            />
          </div>
        </div>

        {/* Experienced Coaching Team */}
        <div className="space-y-10">
          <div className="mx-auto max-w-2xl space-y-4 text-center">
            <SectionHeading>Our Coaching Team</SectionHeading>

            <SectionText>
              Our strength comes from a team of approximately 20 experienced
              fitness and nutrition coaches working together to guide you with
              clarity, consistency, and care.
            </SectionText>
          </div>

          <TeamStrengthCard />
        </div>

        {/* Nourishment & Balance */}
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
          <div className="rounded-3xl bg-[#FAF1E8] p-3 shadow-sm md:p-4">
            <StoryImage
              src="/about-03.png"
              alt="Healthy nutrition and balanced lifestyle"
            />
          </div>

          <div className="space-y-5">
            <SectionHeading>
              Nourishment &amp;
              <br />
              Balance
            </SectionHeading>

            <SectionText>
              Good nutrition is an essential part of a healthy lifestyle. Our
              nutrition guidance and personalized diet planning approach helps
              individuals make better food choices according to their health
              needs and fitness goals.
            </SectionText>

            <SectionText>
              From weight management and muscle building to specialized
              lifestyle nutrition support, we encourage balanced eating habits
              that are practical, sustainable and personalized.
            </SectionText>

            <div className="space-y-3 pt-2">
              {[
                "Customized Nutrition Plans",
                "Nutrition Guidance",
                "Healthy Weight Management",
                "Lifestyle & Metabolic Health",
                "Sustainable Eating Habits",
              ].map((item: string) => (
                <div key={item} className="flex items-center gap-3">
                  <HugeiconsIcon
                    icon={CheckmarkCircle02Icon}
                    size={19}
                    strokeWidth={2}
                    className="shrink-0 text-[#743D1D]"
                  />

                  <span className="text-sm font-medium text-[#6E5442]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-[#743D1D] p-7 text-[#FAF1E8] shadow-sm md:p-10">
            <h3 className="mt-4 text-2xl font-semibold md:text-3xl">
              Our Mission
            </h3>

            <p className="mt-5 text-sm leading-8 text-[#F2E3D2] md:text-base">
              {aboutUs.missionVision.mission}
            </p>
          </div>

          <div className="rounded-3xl border border-[#D8BFA8] bg-[#FAF1E8] p-7 shadow-sm md:p-10">
            <h3 className="mt-4 text-2xl font-semibold text-[#2C1D13] md:text-3xl">
              Our Vision
            </h3>

            <p className="mt-5 text-sm leading-8 text-[#6E5442] md:text-base">
              {aboutUs.missionVision.vision}
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="space-y-10">
          <div className="mx-auto max-w-2xl space-y-4 text-center">
            <SectionHeading>Why Choose Us?</SectionHeading>

            <SectionText>
              We combine expert guidance, personalized attention and
              sustainable lifestyle practices to make every fitness journey
              meaningful.
            </SectionText>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {aboutUs.differentiators.map(
              (item: Differentiator, index: number) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#D8BFA8] bg-[#FAF1E8] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="text-sm font-bold text-[#925C39]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="mt-3 text-lg font-semibold text-[#2C1D13]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#6E5442]">
                    {item.description}
                  </p>
                </div>
              )
            )}
          </div>
        </div>

        {/* Brand Closing */}
        <div className="rounded-3xl border border-[#D8BFA8] bg-[#FAF1E8] px-6 py-12 text-center shadow-sm md:px-12 md:py-16">
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#2C1D13] md:text-5xl">
            {aboutUs.philosophy.title}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#6E5442] md:text-base">
            {aboutUs.closing.message}
          </p>

          <p className="mt-6 text-sm font-semibold tracking-wide text-[#743D1D] md:text-base">
            {aboutUs.closing.tagline}
          </p>
        </div>
      </div>

      {/* Our Impact */}
      <div className="mx-auto mt-20 max-w-6xl">
        <OurImpact />
      </div>
    </section>
    </main>
  );
}

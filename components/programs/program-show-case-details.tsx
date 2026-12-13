
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";

import {
  ArrowRight01Icon,
  Calendar03Icon,
  WorkoutRunIcon,
  CheckmarkCircle02Icon,
} from "@hugeicons/core-free-icons";

import CommonHeroSection from "../common/common-hero-section/common-hero-section";

import {
  programs,
  getProgramBySlug,
} from "./program-show-case-data";

type ShowCasesDetailsProps = {
  slug: string;
  basePath?: string;
};

export default function ShowCasesDetails({
  slug,
  basePath = "/programs",
}: ShowCasesDetailsProps) {
  const program = getProgramBySlug(slug);

  if (!program) return null;

  const normalizedBasePath = basePath.replace(/\/+$/, "");

  // Fix TypeScript never inference for related program slugs.
  const recommendedSlugs: readonly string[] = program.related;

  const recommendedPrograms = programs.filter((item) =>
    recommendedSlugs.includes(item.slug),
  );

  return (
    <main className="overflow-hidden bg-sand text-espresso">
      {/* Hero Section */}

      <CommonHeroSection
        name={program.name}
        title={program.heroTitle}
        description={program.heroDescription}
        button={{
          label: "Explore This Program",
          href: "#program-overview",
        }}
      />

      {/* Program Overview: Image Left, Content Right */}

      <section id="program-overview" className="bg-sand py-10 lg:py-14">
        <div className="container-main grid items-center gap-8 lg:grid-cols-12 lg:gap-10">

          {/* Left Column: Image */}

          <div className="order-1 lg:col-span-6">
            <div className="relative aspect-16/11 w-full overflow-hidden rounded-(--card-radius) border border-warm-border bg-cream shadow-[0_12px_30px_rgb(44_29_19/10%)]">
              <Image
                src={program.image}
                alt={program.title}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-(--espresso)/30 via-transparent to-transparent" />

              <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-(--espresso)/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                <HugeiconsIcon
                  icon={program.icon}
                  size={14}
                  className="text-amber"
                />
                <span>{program.category}</span>
              </span>
            </div>
          </div>

          {/* Right Column: Details & Actions */}

          <div className="order-2 lg:col-span-6">
            <p className="script-eyebrow text-walnut">
              Make time for balance
            </p>

            <h2 className="section-title mt-1 text-espresso">
              {program.title}
            </h2>

            <p className="body-text mt-3 text-(--espresso)/80">
              {program.description}
            </p>

            {/* Program Metadata Pills */}

            <div className="mt-4 flex flex-wrap gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-warm-border bg-warm-white px-3.5 py-1.5 text-xs font-semibold text-espresso">
                <HugeiconsIcon
                  icon={Calendar03Icon}
                  size={15}
                  className="text-walnut"
                />
                <span>{program.duration}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-warm-border bg-warm-white px-3.5 py-1.5 text-xs font-semibold text-espresso">
                <HugeiconsIcon
                  icon={WorkoutRunIcon}
                  size={15}
                  className="text-walnut"
                />
                <span>{program.level}</span>
              </div>
            </div>

            {/* Highlights */}

            <ul className="mt-5 space-y-2">
              {program.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-espresso"
                >
                  <HugeiconsIcon
                    icon={CheckmarkCircle02Icon}
                    size={17}
                    className="mt-0.5 shrink-0 text-walnut"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Key Benefits */}

            {program.benefits.length > 0 && (
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {program.benefits.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="rounded-xl border border-warm-border bg-warm-white/80 p-3"
                  >
                    <h3 className="text-xs font-bold uppercase tracking-wide text-walnut">
                      {benefit.title}
                    </h3>

                    <p className="mt-1 text-xs leading-relaxed text-(--espresso)/80">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Primary & Secondary Action Buttons */}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn-primary group">
                <span>Enquire About {program.name}</span>

                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href={normalizedBasePath || "/"}
                className="inline-flex items-center justify-center rounded-full border border-warm-border bg-warm-white px-4 py-2.5 text-sm font-semibold text-espresso transition-colors hover:bg-cream"
              >
                All Programs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended / Suggested Programs */}

      {recommendedPrograms.length > 0 && (
        <section
          id="programs"
          className="py-10 lg:py-14"
          style={{ backgroundColor: "#f2e3d2" }}
        >
          <div className="container-main">

            {/* Section Heading */}

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="script-eyebrow text-walnut">
                  Continue your journey
                </p>

                <h2 className="section-title mt-1 text-espresso">
                  You May Also Like
                </h2>

                <p className="body-text mt-2 max-w-xl text-(--espresso)/75">
                  Explore complementary practices tailored to support your
                  mind, mobility, and daily wellbeing.
                </p>
              </div>

              <Link
                href={normalizedBasePath || "/"}
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-warm-border bg-warm-white px-4 py-2 text-xs font-semibold text-espresso transition-colors hover:bg-cream sm:self-auto"
              >
                <span>View All</span>
                <HugeiconsIcon icon={ArrowRight01Icon} size={15} />
              </Link>
            </div>

            {/* Suggestion Cards */}

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {recommendedPrograms.map((item) => {
                const targetHref = `${normalizedBasePath}/${item.slug}`;

                return (
                  <article
                    key={item.slug}
                    className="group flex flex-col justify-between overflow-hidden rounded-(--card-radius) border border-warm-border bg-warm-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div>
                      {/* Card Image */}

                      <div className="p-2.5 pb-0">
                        <div className="relative aspect-16/10 w-full overflow-hidden rounded-[calc(var(--card-radius)-6px)] bg-cream">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />

                          <div className="absolute inset-0 bg-linear-to-t from-(--espresso)/40 via-transparent to-transparent" />

                          {/* Category Badge */}

                          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-(--espresso)/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
                            <HugeiconsIcon
                              icon={item.icon}
                              size={13}
                              className="text-amber"
                            />
                            <span>{item.category}</span>
                          </span>

                          {/* Duration Badge */}

                          <span className="absolute right-2.5 bottom-2.5 rounded-full bg-warm-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-espresso">
                            {item.duration}
                          </span>
                        </div>
                      </div>

                      {/* Card Content */}

                      <div className="p-5 pt-4">
                        <p className="text-xs font-semibold text-walnut">
                          {item.name}
                        </p>

                        <h3 className="mt-0.5 font-heading text-xl font-bold text-espresso">
                          {item.title}
                        </h3>

                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-(--espresso)/80">
                          {item.shortDescription}
                        </p>
                      </div>
                    </div>

                    {/* Card Action */}

                    <div className="px-5 pt-1 pb-5">
                      <Link
                        href={targetHref}
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-walnut px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-espresso group-hover:bg-espresso"
                      >
                        <span>Explore {item.title}</span>

                        <HugeiconsIcon
                          icon={ArrowRight01Icon}
                          size={16}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

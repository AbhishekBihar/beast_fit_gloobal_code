
import type { ReactNode } from "react";

type LegalSection = {
  title: string;
  content: ReactNode;
};

type LegalPageProps = {
  title: string;
  effectiveDate?: string;
  subtitle?: string;
  sections: LegalSection[];
};

export default function LegalPage({
  title,
  effectiveDate = "6 December 2026",
  subtitle = "Beast Fit Global – Move Strong, Live Long.",
  sections,
}: LegalPageProps) {
  return (
    <main className="min-h-screen bg-[#FFF9F1] text-[#48230E]">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-[#48230E] px-4 py-16 text-center text-[#FFF6EA] sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,185,113,0.18),transparent_45%)]"
        />

        <div className="relative mx-auto max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#F5B971]">
            Beast Fit Global
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          <p className="mt-4 text-sm text-[#FFF0DE] sm:text-base">
            {subtitle}
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#F5B971]" />

          <p className="mt-5 text-sm text-[#FFF0DE]/80">
            Effective Date: {effectiveDate}
          </p>
        </div>
      </section>

      {/* Legal Content */}
      <section className="px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-2xl border border-[#EAD8C3] bg-white p-5 shadow-sm sm:p-8 lg:p-12">
            <div className="space-y-9">
              {sections.map((section, index) => (
                <section
                  key={`${index}-${section.title}`}
                  className="scroll-mt-24"
                >
                  <h2 className="mb-3 text-lg font-bold leading-snug text-[#48230E] sm:text-xl">
                    {section.title}
                  </h2>

                  <div className="space-y-3 text-sm leading-7 text-[#634B39] sm:text-base sm:leading-8 [&_a]:text-[#A85C20] [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2 [&_ol]:space-y-2">
                    {section.content}
                  </div>
                </section>
              ))}
            </div>

            {/* Bottom Branding */}
            <div className="mt-12 border-t border-[#EAD8C3] pt-8 text-center">
              <p className="text-base font-bold tracking-wide text-[#48230E]">
                BEAST FIT GLOBAL
              </p>

              <p className="mt-2 text-sm font-medium text-[#B87536]">
                Move Strong, Live Long.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

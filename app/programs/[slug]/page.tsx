import { Suspense } from "react";
import { notFound } from "next/navigation";

import {
  programs,
  getProgramBySlug,
} from "@/components/programs/program-show-case-data";
import ShowCasesDetails from "@/components/programs/program-show-case-details";
import { pageMetadata, searchDescription } from "@/lib/seo";
import type { Metadata } from "next";

export function generateStaticParams() {
  return programs.map((program) => ({
    slug: program.slug,
  }));
}

export async function generateMetadata({ params }: ProgramPageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) return { title: "Program Not Found", robots: { index: false, follow: false } };
  const description = searchDescription(program.description);
  return pageMetadata(`${program.title}: ${program.name}`, description, `/programs/${program.slug}`);
}

type ProgramPageProps = {
  params: Promise<{ slug: string }>;
};

async function ProgramPageContent({ params }: ProgramPageProps) {
  const { slug } = await params;

  const program = getProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://beastfitglobal.com").replace(/\/$/, "");
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: program.title,
    description: program.description,
    url: `${siteUrl}/programs/${program.slug}`,
    provider: { "@type": "Organization", name: "Beast Fit Global", url: siteUrl },
    areaServed: ["India", "Worldwide"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }} />
      <ShowCasesDetails slug={program.slug} />
    </>
  );
}

export default function ProgramPage({ params }: ProgramPageProps) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center bg-[#FBF8F4]">
          <div className="text-center">
            <div className="mx-auto size-9 animate-spin rounded-full border-4 border-[#E9DED3] border-t-[#754A2E]" />
            <p className="mt-4 text-sm text-[#754A2E]">
              Loading program...
            </p>
          </div>
        </div>
      }
    >
      <ProgramPageContent params={params} />
    </Suspense>
  );
}

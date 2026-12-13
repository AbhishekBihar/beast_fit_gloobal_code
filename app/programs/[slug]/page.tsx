import { Suspense } from "react";
import { notFound } from "next/navigation";

import {
  programs,
  getProgramBySlug,
} from "@/components/programs/program-show-case-data";
import ShowCasesDetails from "@/components/programs/program-show-case-details";

export function generateStaticParams() {
  return programs.map((program) => ({
    slug: program.slug,
  }));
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

  return (
    <>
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
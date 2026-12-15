import { Suspense } from "react";
import { notFound } from "next/navigation";
import { coachesData, getCoachBySlug } from "@/components/coach-section/coaches";
import CoachDetailView from "@/components/coach-section/coach-detail-view";
import { pageMetadata, searchDescription } from "@/lib/seo";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return coachesData.map((coach) => ({
    slug: coach.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const coach = getCoachBySlug(slug);
  if (!coach) return { title: "Coach Not Found", robots: { index: false, follow: false } };
  return pageMetadata(`${coach.name} – ${coach.role}`, searchDescription(`${coach.bio} Learn about specialties and coaching experience.`), `/coaches/${coach.slug}`);
}

async function ResolvedCoachProfile({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const coach = getCoachBySlug(slug);

  if (!coach) {
    notFound();
  }

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://beastfitglobal.com").replace(/\/$/, "");
  const coachSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: coach.name,
    jobTitle: coach.role,
    description: coach.bio,
    url: `${siteUrl}/coaches/${coach.slug}`,
    worksFor: { "@type": "Organization", name: "Beast Fit Global", url: siteUrl },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(coachSchema).replace(/</g, "\\u003c") }} />
      <CoachDetailView coach={coach} />
    </>
  );
}

function CoachProfileSkeleton() {
  return (
    <section className="min-h-screen w-full bg-[#f7efe6] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="h-5 w-32 rounded-lg bg-[#e6d3be] animate-pulse mb-6" />
        <div className="rounded-4xl bg-[#f2e3d2] border border-[#e2ccb4] p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="w-full aspect-4/4.5 rounded-2xl bg-[#e4ceb6] animate-pulse" />
              <div className="grid grid-cols-2 gap-3">
                <div className="h-20 rounded-2xl bg-[#fbf6f0] border border-[#e5d1bc] animate-pulse" />
                <div className="h-20 rounded-2xl bg-[#fbf6f0] border border-[#e5d1bc] animate-pulse" />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <div className="h-6 w-48 rounded-full bg-[#fbf6f0] animate-pulse" />
              <div className="h-10 w-64 rounded-xl bg-[#e4ceb6] animate-pulse" />
              <div className="h-24 w-full rounded-2xl bg-[#fbf6f0] animate-pulse" />
              <div className="h-32 w-full rounded-2xl bg-[#fbf6f0] animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function CoachProfilePage({ params }: PageProps) {
  return (
    <Suspense fallback={<CoachProfileSkeleton />}>
      <ResolvedCoachProfile params={params} />
    </Suspense>
  );
}

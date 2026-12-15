import type { MetadataRoute } from "next";
import { programs } from "@/components/programs/program-show-case-data";
import { coachesData } from "@/components/coach-section/coaches";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://beastfitglobal.com").replace(/\/$/, "");
  const publicPaths = [
    "/", "/about", "/services", "/programs", "/coaches", "/membership",
    "/video-stories", "/contact", "/refund-cancellation-policy", "/disclaimer",
  ];
  return [
    ...publicPaths.map((path) => ({ url: `${siteUrl}${path}` })),
    ...programs.map((program) => ({ url: `${siteUrl}/programs/${program.slug}` })),
    ...coachesData.map((coach) => ({ url: `${siteUrl}/coaches/${coach.slug}` })),
  ];
}

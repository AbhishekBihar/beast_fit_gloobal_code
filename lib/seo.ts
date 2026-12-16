import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://beastfitglobal.com").replace(/\/$/, "");

export function absoluteUrl(path: string): string {
  return new URL(path, `${SITE_URL}/`).toString();
}

export function searchDescription(content: string, maxLength = 160): string {
  const normalized = content.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;

  const excerpt = normalized.slice(0, maxLength - 1);
  const lastWordBoundary = excerpt.lastIndexOf(" ");
  return `${excerpt.slice(0, lastWordBoundary > 0 ? lastWordBoundary : excerpt.length).trimEnd()}...`;
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Beast Fit Global",
      title,
      description,
      url: absoluteUrl(path),
      images: [{ url: "/images/hero-section.png", alt: "Beast Fit Global fitness coaching" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/images/hero-section.png"] },
    robots: { index: true, follow: true },
  };
}

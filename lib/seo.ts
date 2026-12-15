import type { Metadata } from "next";

export function searchDescription(content: string, maxLength = 160): string {
  const normalized = content.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;

  const excerpt = normalized.slice(0, maxLength - 1);
  const lastWordBoundary = excerpt.lastIndexOf(" ");
  return `${excerpt.slice(0, lastWordBoundary > 0 ? lastWordBoundary : excerpt.length).trimEnd()}…`;
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Beast Fit Global",
      title,
      description,
      url: path,
      images: [{ url: "/images/hero-section.png", alt: "Beast Fit Global fitness coaching" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/images/hero-section.png"] },
    robots: { index: true, follow: true },
  };
}

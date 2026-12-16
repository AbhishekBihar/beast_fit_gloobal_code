import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://beastfitglobal.com";
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/checkout/", "/payment/"] },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: ["/api/", "/checkout/", "/payment/"] },
      { userAgent: "PerplexityBot", allow: "/", disallow: ["/api/", "/checkout/", "/payment/"] },
      { userAgent: "GPTBot", disallow: "/" },
    ],
    sitemap: `${siteUrl.replace(/\/$/, "")}/sitemap.xml`,
  };
}

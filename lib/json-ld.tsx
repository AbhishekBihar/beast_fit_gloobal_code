import { SITE_URL } from "@/lib/seo";

type JsonLdValue = Record<string, unknown>;

export function JsonLd({ data }: { data: JsonLdValue | JsonLdValue[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function pageSchema(type: "AboutPage" | "ContactPage" | "CollectionPage", path: string, name: string, description: string) {
  const url = new URL(path, `${SITE_URL}/`).toString();
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    description,
    url,
    isPartOf: { "@type": "WebSite", name: "BEAST FIT GLOBAL", url: SITE_URL },
    about: { "@type": "Organization", name: "BEAST FIT GLOBAL", url: SITE_URL },
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: new URL(path, `${SITE_URL}/`).toString(),
    })),
  };
}

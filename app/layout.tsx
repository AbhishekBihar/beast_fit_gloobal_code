import { Suspense } from "react";
import type { Metadata } from "next";
import { Caveat, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

// Components
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter-loaded",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  weight: ["400", "700"],
  variable: "--font-playfair-loaded",
  subsets: ["latin"],
});

const caveat = Caveat({
  weight: ["700"],
  variable: "--font-caveat-loaded",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://beastfitglobal.com"),
  title: {
    default: "Beast Fit Global | Online Fitness, Diet & Wellness Coaching",
    template: "%s | Beast Fit Global",
  },
  description: "Personalized fitness coaching, nutrition guidance and wellness programs from Beast Fit Global, based in Delhi and supporting clients across India and worldwide.",
  applicationName: "Beast Fit Global",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Beast Fit Global",
    title: "Beast Fit Global | Online Fitness, Diet & Wellness Coaching",
    description: "Explore personalized diet guidance, online fitness coaching and wellness programs with Beast Fit Global.",
    url: "/",
    images: [{ url: "/images/hero-section.png", alt: "Beast Fit Global fitness coaching" }],
  },
  twitter: { card: "summary_large_image", title: "Beast Fit Global | Online Fitness, Diet & Wellness Coaching", description: "Explore personalized diet guidance, online fitness coaching and wellness programs with Beast Fit Global.", images: ["/images/hero-section.png"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://beastfitglobal.com";
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Beast Fit Global",
    url: siteUrl,
    logo: `${siteUrl.replace(/\/$/, "")}/images/logo-Photoroom.svg`,
    description: "Fitness coaching, nutrition guidance and wellness programs based in Delhi, India, supporting clients across India and worldwide.",
    email: "beastfitglobal@gmail.com",
    telephone: "+91 7322968847",
    sameAs: ["https://www.instagram.com/beastfitglobal/"],
  };
  const websiteSchema = { "@context": "https://schema.org", "@type": "WebSite", name: "Beast Fit Global", url: siteUrl, inLanguage: "en-IN" };
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c") }} />
        <Suspense fallback={<div className="h-16 w-full bg-[#F2E3D2]" />}>
          <Navbar />
        </Suspense>

        <main className="flex-1">{children}</main>

        <Footer />
      </body>
    </html>
  );
}

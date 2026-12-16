import { Suspense } from "react";
import type { Metadata } from "next";
import { Caveat, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

// Components
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";
import { SITE_URL } from "@/lib/seo";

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
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "Beast Fit Global | Online Fitness, Diet & Wellness Coaching",
    template: "%s | Beast Fit Global",
  },
  description: "Personalized fitness coaching, nutrition guidance and wellness programs from Beast Fit Global, based in Delhi and supporting clients across India and worldwide.",
  applicationName: "Beast Fit Global",
  icons: {
    icon: [
      { url: "/images/brand-mark.svg", sizes: "any", type: "image/svg+xml" },
      { url: "/images/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/images/brand-mark.svg",
    apple: [
      { url: "/images/apple-touch-icon.svg", sizes: "any", type: "image/svg+xml" },
      { url: "/images/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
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
  const siteUrl = SITE_URL;
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Beast Fit Global",
    url: siteUrl,
    logo: `${siteUrl}/images/brand-mark.svg`,
    description: "Fitness coaching, nutrition guidance and wellness programs based in Delhi, India, supporting clients across India and worldwide.",
    email: "beastfitglobal@gmail.com",
    telephone: "+91 7322968847",
    areaServed: ["India", "Worldwide"],
    slogan: "MOVE STRONG. LIVE LONG.",
    knowsAbout: ["Online fitness coaching", "Nutrition guidance", "Weight management", "Strength training", "Women's wellness", "PCOS/PCOD lifestyle support", "Menopause and perimenopause wellness", "Beginner fitness"],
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
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-md focus:bg-[#2C1D13] focus:px-4 focus:py-2 focus:text-white focus:outline-2 focus:outline-offset-2 focus:outline-[#2C1D13]">Skip to main content</a>
        <Suspense fallback={<div className="h-16 w-full bg-[#F2E3D2]" />}>
          <Navbar />
        </Suspense>

        <div id="main-content" tabIndex={-1} className="flex-1">{children}</div>

        <Footer />
      </body>
    </html>
  );
}

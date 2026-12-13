import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Facebook01Icon,
  InstagramIcon,
  Linkedin01Icon,
  PinterestIcon,
  YoutubeIcon,
} from "@hugeicons/core-free-icons";

import {
  navItems,
  footerLegalLinks,
} from "../../constants/navItems";

const BRAND_NAME = "Beast Fit Global";

const footerGroups = navItems
  .filter((item) => item.label !== "Services")
  .map((item) => ({
    title: item.label,
    links: [
      { label: item.label, href: item.href },
      ...(item.children ?? []),
    ],
  }));

const servicesItem = navItems.find(
  (item) => item.label === "Services"
);

const socialPlatforms = [
  { key: "youtube", label: "YouTube", icon: YoutubeIcon },
  { key: "instagram", label: "Instagram", icon: InstagramIcon },
  { key: "facebook", label: "Facebook", icon: Facebook01Icon },
  { key: "pinterest", label: "Pinterest", icon: PinterestIcon },
  { key: "linkedin", label: "LinkedIn", icon: Linkedin01Icon },
] as const;

type SocialPlatform = (typeof socialPlatforms)[number]["key"];

type FooterProps = {
  socialLinks?: Partial<Record<SocialPlatform, string>>;
};

export default function Footer({
  socialLinks = {},
}: FooterProps) {
  const activeSocials = socialPlatforms.flatMap(
    ({ key, label, icon }) => {
      const href = socialLinks[key];

      return href ? [{ key, label, icon, href }] : [];
    }
  );

  return (
    <footer className="relative isolate overflow-hidden bg-[#48230E] text-[#FFF6EA]">

      {/* Background Image */}
      <Image
        src="/footer.png"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />

      {/* Background Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#241005]/80"
      />

      <div className="mx-auto max-w-360 px-4 py-10 sm:px-8 lg:px-12 lg:py-14">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4 xl:grid-cols-5 xl:gap-x-10">

          {/* Brand & Socials */}
          <div className="col-span-2 flex min-w-0 flex-col items-start sm:col-span-1">

            <Link
              href="/"
              className="inline-flex rounded-lg bg-white px-3 py-1.5 shadow-xs transition hover:bg-[#FFFDF9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFE1B5]"
            >
              <Image
                src="/images/logo-Photoroom.svg"
                alt={BRAND_NAME}
                width={1600}
                height={900}
                className="h-auto w-32 sm:w-36"
              />
            </Link>

            <p className="mt-3 text-sm font-semibold tracking-wide text-[#F5B971]">
              Move • Heal • Grow
            </p>

            <p className="mt-1.5 max-w-[28ch] text-sm leading-relaxed text-[#FFF0DE]">
              Empowering you to live your healthiest life.
            </p>

            {/* Social Media Links */}
            {activeSocials.length > 0 && (
              <ul
                role="list"
                aria-label="Social media"
                className="mt-4 flex flex-wrap gap-2"
              >
                {activeSocials.map(
                  ({ key, label, icon, href }) => (
                    <li key={key}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${BRAND_NAME} on ${label}`}
                        className="inline-flex size-11 items-center justify-center rounded-full border border-[#FFE1B5]/40 text-[#FFE1B5] transition hover:border-[#FFE1B5] hover:bg-[#FFE1B5]/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFE1B5]"
                      >
                        <HugeiconsIcon
                          icon={icon}
                          size={17}
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  )
                )}
              </ul>
            )}

          </div>

          {/* Navigation Columns */}
          {footerGroups.map(({ title, links }) => (
            <nav
              key={title}
              aria-label={title}
              className="min-w-0"
            >
              <h2 className="mb-3 border-b border-[#FFE1B5]/25 pb-1.5 text-sm font-bold uppercase tracking-wider text-[#FFE1B5]!">
                {title}
              </h2>

              <ul role="list" className="space-y-1">
                {links.map(({ label, href }) => (
                  <li key={href} className="min-w-0">
                    <Link
                      href={href}
                      className="inline-flex min-h-8 max-w-full items-center rounded-sm py-1 text-sm leading-snug wrap-break-word text-[#FFF6EA] underline-offset-4 transition hover:text-[#FFE1B5] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFE1B5]"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Legal & Policies */}
          <nav
            aria-label="Legal and Policies"
            className="min-w-0"
          >
            <h2 className="mb-3 border-b border-[#FFE1B5]/25 pb-1.5 text-sm font-bold uppercase tracking-wider text-[#FFE1B5]!">
              Legal & Policies
            </h2>

            <ul role="list" className="space-y-1">
              {footerLegalLinks.map(({ label, href }) => (
                <li key={href} className="min-w-0">
                  <Link
                    href={href}
                    className="inline-flex min-h-8 max-w-full items-center rounded-sm py-1 text-sm leading-snug wrap-break-word text-[#FFF6EA] underline-offset-4 transition hover:text-[#FFE1B5] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFE1B5]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

        </div>

        {/* Services Directory */}
        {servicesItem && (
          <nav
            aria-label={servicesItem.label}
            className="mt-10 border-t border-[#FFE1B5]/20 pt-7 lg:mt-12 lg:pt-8"
          >
            <h2 className="mb-4 text-base font-bold tracking-wide text-[#FFE1B5]">
              {servicesItem.label}
            </h2>

            <ul
              role="list"
              className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3 md:grid-cols-4 lg:gap-x-8"
            >
              {[
                {
                  label: servicesItem.label,
                  href: servicesItem.href,
                },
                ...(servicesItem.children ?? []),
              ].map(({ label, href }) => (
                <li key={href} className="min-w-0">
                  <Link
                    href={href}
                    className="inline-flex min-h-8 max-w-full items-center rounded-sm py-1 text-sm leading-snug wrap-break-word text-[#FFF6EA] underline-offset-4 transition hover:text-[#FFE1B5] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFE1B5]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#FFE1B5]/25 pt-5 text-xs leading-relaxed text-[#FFF0DE]/90 sm:flex-row lg:mt-10">

          <p className="text-center sm:text-left">
            © 2026 {BRAND_NAME}. All rights reserved. Designed with{" "}
            <span aria-label="love">♡</span>.
          </p>

          <p className="text-center text-[#FFE1B5] sm:text-right">
            Move • Heal • Grow
          </p>

        </div>

      </div>
    </footer>
  );
}
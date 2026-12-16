
import Image from "next/image";
import Link from "next/link";
import CommonHeroSection from "@/components/common/common-hero-section/common-hero-section";
import SocialMediaIcon from "@/components/social-media/social-media";
import { HugeiconsIcon } from "@hugeicons/react";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, pageSchema, breadcrumbSchema } from "@/lib/json-ld";

export const metadata = pageMetadata("Contact Fitness Coaches in Delhi & Online", "Contact Beast Fit Global to ask about personalized fitness coaching, nutrition guidance, membership plans, and online wellness programs.", "/contact");
import {
  Mail01Icon,
  Call02Icon,
  WhatsappIcon,
  ArrowUpRight01Icon,
  Calendar03Icon,
  HandshakeIcon,
  CheckmarkCircle02Icon,
} from "@hugeicons/core-free-icons";

const CONTACT_EMAIL = "beastfitglobal@gmail.com";
const DISPLAY_PHONE = "+91 7322968847";
const WHATSAPP_NUMBER = "7322968847";

function buildWhatsAppUrl(text?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;

  if (!text?.trim()) return base;

  return `${base}?text=${encodeURIComponent(text.trim())}`;
}

export default function Contact() {
  const quickWhatsAppHref = buildWhatsAppUrl(
    "Hello! I'm reaching out through your website. I'd like to know more about your programs.",
  );

  return (
    <main className="bg-[#F2E3D2] text-[#2C1D13]">
      <JsonLd data={[pageSchema("ContactPage", "/contact", "Contact BEAST FIT GLOBAL", "Contact the Delhi based coaching team by phone, WhatsApp, or email."), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])]} />
      {/* Hero Section */}
      <CommonHeroSection
        name="Contact"
        title="Let's start a conversation"
        description="Have a question, an idea, or something exciting in mind? We'd love to hear from you. Reach out and let's make something happen."
        image="/hero-section-02.png"
        imageAlt="Contact us"
      />

      {/* Main Contact Section */}
      <section className="px-5 py-12 md:px-10 md:py-16 lg:px-20">
        <div className="mx-auto max-w-7xl">

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">

            {/* LEFT COLUMN: Introduction and Image */}
            <div className="lg:col-span-6">

              <div>
                

                <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#2C1D13] sm:text-4xl">
                  Connect With Our Team
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-[#6E5442] md:text-base">
                  Whether you&apos;re exploring our programs, looking for guidance,
                  or simply have a question, we&apos;re always happy to hear from
                  you. Our team is here to help you find the right direction.
                </p>
              </div>

              {/* Team Image */}
              <div className="mt-7 overflow-hidden rounded-3xl border border-[#D8BFA8] bg-[#FAF1E8] shadow-[0_12px_35px_rgba(74,53,37,0.10)]">

                <div className="relative aspect-4/3 w-full overflow-hidden bg-[#E8D5C0]">

                  <Image
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwfErBwCWw-_mjIwZVD7G1yPkGpulgKIn-DXtvi3QTIYvBn6CoJs3MvNwF&s=10"
                    alt="Our support team ready to help"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-contain object-center"
                  />

                </div>

                <div className="border-t border-[#D8BFA8]/70 px-5 py-4 sm:px-6">
                  <p className="font-serif text-lg font-semibold text-[#3B1E0E]">
                    A conversation is where it begins.
                  </p>

                  <p className="mt-1 text-sm leading-relaxed text-[#806650]">
                    Get in touch with us. We&apos;re just a message away.
                  </p>
                </div>

              </div>

              {/* Quick WhatsApp CTA */}
              <div className="mt-6 rounded-2xl bg-[#743D1D] p-5 text-white shadow-[0_8px_25px_rgba(74,37,17,0.14)] sm:p-6">

                <div className="flex items-center gap-4">

                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/15">
                    <HugeiconsIcon
                      icon={WhatsappIcon}
                      size={26}
                      className="text-[#8FF0AE]"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium uppercase tracking-wider text-[#E4C5A9]">
                      Quickest way to reach us
                    </p>

                    <h3 className="mt-1 text-lg font-semibold">
                      Let&apos;s talk on WhatsApp
                    </h3>
                  </div>

                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#EBD7C5]">
                  Have a question? Start a direct conversation with our team
                  and we&apos;ll be happy to assist you.
                </p>

                <Link
                  href={quickWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#3B1E0E] transition-all duration-300 hover:bg-[#F2E3D2] sm:w-auto"
                >
                  <HugeiconsIcon icon={WhatsappIcon} size={19} />

                  <span>Chat With Us</span>

                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    size={17}
                  />
                </Link>

              </div>
            </div>

            {/* RIGHT COLUMN: Contact Details + What Happens Next */}
            <div className="lg:col-span-6">

              {/* Direct Contact Information */}
              <div className="rounded-3xl border border-[#D8BFA8] bg-[#FAF1E8] p-5 shadow-[0_8px_30px_rgba(74,53,37,0.06)] sm:p-7">

                <div>

                  <h3 className="mt-2 font-serif text-2xl font-bold text-[#2C1D13] sm:text-3xl">
                    We&apos;d Love to Hear From You
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#806650]">
                    Choose the most convenient way to connect with our team.
                  </p>
                </div>

                <div className="mt-7 space-y-3">

                  {/* Email Card */}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#E3D1BE] bg-white/75 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A56B43] hover:bg-white hover:shadow-md"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">

                      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#743D1D] text-white">
                        <HugeiconsIcon
                          icon={Mail01Icon}
                          size={22}
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#987C66]">
                          Email Us
                        </p>

                        <p className="mt-1 break-all text-sm font-bold text-[#2C1D13] sm:text-base">
                          {CONTACT_EMAIL}
                        </p>
                      </div>

                    </div>

                    <HugeiconsIcon
                      icon={ArrowUpRight01Icon}
                      size={19}
                      className="shrink-0 text-[#987C66] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#743D1D]"
                    />
                  </a>

                  {/* Phone Card */}
                  <a
                    href={`tel:${DISPLAY_PHONE.replace(/\s+/g, "")}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#E3D1BE] bg-white/75 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A56B43] hover:bg-white hover:shadow-md"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">

                      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#743D1D] text-white">
                        <HugeiconsIcon
                          icon={Call02Icon}
                          size={22}
                        />
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#987C66]">
                          Call Us
                        </p>

                        <p className="mt-1 text-sm font-bold text-[#2C1D13] sm:text-base">
                          {DISPLAY_PHONE}
                        </p>
                      </div>

                    </div>

                    <HugeiconsIcon
                      icon={ArrowUpRight01Icon}
                      size={19}
                      className="shrink-0 text-[#987C66] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#743D1D]"
                    />
                  </a>

                  {/* WhatsApp Card */}
                  <a
                    href={quickWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Chat on WhatsApp at ${DISPLAY_PHONE}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#D1E6D3] bg-[#F4FBF3] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-white hover:shadow-md"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">

                      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white">
                        <HugeiconsIcon
                          icon={WhatsappIcon}
                          size={23}
                        />
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#55815C]">
                          WhatsApp
                        </p>

                        <p className="mt-1 text-sm font-bold text-[#2C1D13] sm:text-base">
                          {DISPLAY_PHONE}
                        </p>
                      </div>

                    </div>

                    <HugeiconsIcon
                      icon={ArrowUpRight01Icon}
                      size={19}
                      className="shrink-0 text-[#55815C] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </a>

                </div>
              </div>

              {/* What Happens Next */}
              <div className="mt-6 overflow-hidden rounded-3xl border border-[#D8BFA8] bg-[#E8D5C0] p-5 shadow-[0_8px_30px_rgba(74,53,37,0.07)] sm:p-7">

                <div className="flex items-center gap-3">

                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#743D1D] text-white">
                    <HugeiconsIcon
                      icon={HandshakeIcon}
                      size={23}
                    />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#987052]">
                      Simple and easy
                    </p>

                    <h3 className="mt-0.5 font-serif text-2xl font-bold text-[#3B1E0E]">
                      What Happens Next?
                    </h3>
                  </div>

                </div>

                <p className="mt-3 text-sm leading-6 text-[#765C47]">
                  Getting started is simple. Here&apos;s what happens after you
                  reach out to us.
                </p>

                {/* Steps */}
                <div className="relative mt-7 space-y-6">

                  {/* Vertical connector */}
                  <div className="absolute top-7 bottom-7 left-4.75 w-px bg-[#B99B7F]" />

                  {/* Step 1 */}
                  <div className="relative flex items-start gap-4">

                    <div className="z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-4 border-[#E8D5C0] bg-[#743D1D] text-white">
                      <HugeiconsIcon
                        icon={WhatsappIcon}
                        size={19}
                      />
                    </div>

                    <div className="pt-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#987052]">
                        Step 01
                      </p>

                      <h4 className="mt-1 text-sm font-bold text-[#3B1E0E] sm:text-base">
                        Start a Conversation
                      </h4>

                      <p className="mt-1 text-sm leading-6 text-[#765C47]">
                        Chat opens directly on WhatsApp ({DISPLAY_PHONE}).
                      </p>
                    </div>

                  </div>

                  {/* Step 2 */}
                  <div className="relative flex items-start gap-4">

                    <div className="z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-4 border-[#E8D5C0] bg-[#743D1D] text-white">
                      <HugeiconsIcon
                        icon={Calendar03Icon}
                        size={19}
                      />
                    </div>

                    <div className="pt-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#987052]">
                        Step 02
                      </p>

                      <h4 className="mt-1 text-sm font-bold text-[#3B1E0E] sm:text-base">
                        We Review Your Inquiry
                      </h4>

                      <p className="mt-1 text-sm leading-6 text-[#765C47]">
                        A team member reviews your inquiry and understands
                        how we can help.
                      </p>
                    </div>

                  </div>

                  {/* Step 3 */}
                  <div className="relative flex items-start gap-4">

                    <div className="z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-4 border-[#E8D5C0] bg-[#743D1D] text-white">
                      <HugeiconsIcon
                        icon={CheckmarkCircle02Icon}
                        size={19}
                      />
                    </div>

                    <div className="pt-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#987052]">
                        Step 03
                      </p>

                      <h4 className="mt-1 text-sm font-bold text-[#3B1E0E] sm:text-base">
                        Get a Personal Response
                      </h4>

                      <p className="mt-1 text-sm leading-6 text-[#765C47]">
                        We reply within 24–48 business hours.
                      </p>
                    </div>

                  </div>

                </div>

                {/* Bottom CTA */}
                <Link
                  href={quickWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#743D1D] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#4A2511] hover:shadow-lg"
                >
                  <HugeiconsIcon
                    icon={WhatsappIcon}
                    size={19}
                  />

                  <span>Start a Conversation</span>

                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    size={17}
                  />
                </Link>

              </div>
            </div>

          </div>

          {/* Social Media Section */}
          <div className="mt-14 flex flex-col justify-between gap-6 rounded-3xl bg-[#743D1D] p-6 text-white shadow-[0_10px_30px_rgba(74,37,17,0.12)] md:flex-row md:items-center md:p-8">

            <div className="max-w-lg">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E4C5A9]">
                Stay connected
              </span>

              <h3 className="mt-3 font-serif text-2xl font-semibold text-white md:text-3xl">
                Let&apos;s connect on social media.
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#EBD7C5]">
                Follow us for updates, inspiration, announcements, and a
                little more of what we do.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <SocialMediaIcon
                direction="row"
                gap={4}
                size={24}
                socials={["instagram", "facebook", "whatsapp"]}
                iconClassName="flex size-12 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#743D1D]"
              />
            </div>

          </div>

        </div>
      </section>
    </main>
  );
}

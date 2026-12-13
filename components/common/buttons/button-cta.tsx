import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

type CommonCTAProps = {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
  className?: string;
};

export default function CommonCTA({
  title = "Ready to Start Your Transformation?",
  description = "Find your ideal coach and take the first step towards a stronger, healthier and more confident you.",
  buttonText = "Get Started",
  buttonHref = "/contact",
  className = "",
}: CommonCTAProps) {
  return (
    <section
      className={`rounded-3xl border border-[#8c5a32]/40 bg-[#5e3419] px-6 py-8 text-center shadow-[0_8px_30px_rgba(78,42,18,0.15)] sm:px-10 sm:py-10 ${className}`}
    >
      <h2 className="text-white! font-serif text-2xl font-bold sm:text-3xl">
        {title}
      </h2>

      <p className="mx-auto mt-3 max-w-xl text-white! text-sm leading-6">
        {description}
      </p>

      <Link
        href={buttonHref}
        className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-[#f2e3d2] px-6 py-3 text-sm font-bold text-[#5e3419] shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-white active:scale-[0.98]"
      >
        {buttonText}

        <HugeiconsIcon
          icon={ArrowRight01Icon}
          size={16}
          strokeWidth={2}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </section>
  );
}

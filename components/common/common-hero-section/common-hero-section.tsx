
import Image from "next/image";
import Link from "next/link";

type CommonHeroSectionProps = {
  title: string;
  name?: string;
  description: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  button?: {
    label: string;
    href: string;
  };
};

export default function CommonHeroSection({
  title,
  name,
  description,
  image = "/hero-section-02.png",
  imageAlt = "Fitness coach in the studio",
  imagePosition = "object-center lg:object-[center_35%]",
  button,
}: CommonHeroSectionProps) {
  return (
    <section className="bg-[#F2E3D2] text-[#2C1D13]">
      <div className="mx-auto grid max-w-360 items-center gap-6 px-[4.6%] py-8 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:px-[3%] lg:py-10">
        <div className="text-center lg:text-left">
          {name && (
            <p className="mb-2 font-serif text-xl font-semibold italic sm:text-2xl">
              {name}
            </p>
          )}

          <h1 className="font-serif text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.05] font-bold">
            {title}
          </h1>

          <p className="mt-3 text-sm leading-relaxed sm:text-base">
            {description}
          </p>

          {button && (
            <Link
              href={button.href}
              className="mt-4 inline-flex min-h-13 w-[78%] max-w-80 items-center justify-center gap-2.5 rounded-full bg-[#743D1D] bg-linear-to-b from-[#9C582C] via-[#743D1D] to-[#8D4B27] px-3 py-2.5 text-[clamp(1rem,4.4vw,1.375rem)] font-semibold text-white shadow-[0_3px_8px_#5C2E1533] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5C2E15] sm:min-h-16 lg:min-h-12 lg:w-auto lg:px-5 lg:text-base"
            >
              {button.label}
              <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>

        <figure className="relative m-0 aspect-452/263 w-full overflow-hidden rounded-[clamp(1rem,4vw,1.25rem)] lg:aspect-[1.94]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(min-width: 1440px) 650px, (min-width: 1024px) 46vw, 91vw"
            className={`object-cover ${imagePosition}`}
          />
        </figure>
      </div>
    </section>
  );
}

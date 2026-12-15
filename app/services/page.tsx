import Link from "next/link";
import WellnessServices from "@/components/service/service";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Fitness, Diet & Wellness Services",
  "Explore personalized diet plans, workout coaching, weight management, strength training, women's wellness and lifestyle support from Beast Fit Global.",
  "/services",
);

export default function Services() {
  return (
    <>
      <WellnessServices
        heading="Fitness, Nutrition & Wellness Services"
        description="Explore personalized nutrition guidance, workout plans, strength and weight management coaching, wellness support, live classes and ongoing accountability. Support is tailored to your goals and is not a substitute for medical diagnosis or treatment."
      />
      <section className="bg-[#F2E3D2] px-5 py-10 text-center text-[#2C1D13] md:px-10">
        <p className="mx-auto max-w-3xl text-sm leading-7 text-[#6E5442] md:text-base">
          Specialized fitness and lifestyle support can complement care from your healthcare provider. For details about a specific program, explore our{" "}
          <Link className="font-semibold text-[#743D1D] underline underline-offset-4" href="/programs">fitness and nutrition programs</Link>{" "}
          or <Link className="font-semibold text-[#743D1D] underline underline-offset-4" href="/disclaimer">read our wellness disclaimer</Link>. To discuss which options match your goals, <Link className="font-semibold text-[#743D1D] underline underline-offset-4" href="/contact">contact our team</Link>.
        </p>
      </section>
    </>
  );
}

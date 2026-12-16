import Link from "next/link";
import WellnessServices from "@/components/service/service";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, pageSchema, breadcrumbSchema } from "@/lib/json-ld";

export const metadata = pageMetadata(
  "Fitness, Diet & Wellness Services",
  "Explore personalized diet plans, workout coaching, weight management, strength training, women's wellness and lifestyle support from Beast Fit Global.",
  "/services",
);

export default function Services() {
  return (
    <main>
      <JsonLd data={[pageSchema("CollectionPage", "/services", "Fitness, Nutrition & Wellness Services", "Personalized coaching and wellness support from BEAST FIT GLOBAL."), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])]} />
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
      <section aria-labelledby="service-faq-heading" className="bg-[#FBF8F4] px-5 py-14 text-[#2C1D13] md:px-10">
        <div className="mx-auto max-w-4xl">
          <h2 id="service-faq-heading" className="font-serif text-3xl font-semibold">Questions about coaching</h2>
          <div className="mt-7 divide-y divide-[#D8BFA8]">
            <article className="py-5">
              <h3 className="text-lg font-semibold">How does online fitness coaching work?</h3>
              <p className="mt-2 leading-7 text-[#6E5442]">After you contact the team, you can discuss your goals, schedule, preferences, and experience. Coaching options include personalized workout guidance, nutrition support, one-to-one consultations, and live or recorded classes, depending on the selected service.</p>
            </article>
            <article className="py-5">
              <h3 className="text-lg font-semibold">Can a plan be tailored to my routine and food preferences?</h3>
              <p className="mt-2 leading-7 text-[#6E5442]">The service offering includes customized workout and diet guidance shaped around goals, daily routine, and food preferences. Contact the team to confirm what is included in a specific plan.</p>
            </article>
            <article className="py-5">
              <h3 className="text-lg font-semibold">Can fitness coaching replace medical care?</h3>
              <p className="mt-2 leading-7 text-[#6E5442]">No. Fitness and lifestyle guidance is not medical diagnosis or treatment. If you have a health condition, are pregnant, or are managing medication, consult your qualified healthcare provider before changing exercise or nutrition habits.</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}

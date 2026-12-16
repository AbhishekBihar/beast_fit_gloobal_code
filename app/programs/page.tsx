import CommonHeroSection from "@/components/common/common-hero-section/common-hero-section";
import { ProgramShowcase } from "@/components/programs/program-show-case";
import React from "react";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Online Fitness & Nutrition Programs", "Browse Beast Fit Global programs for fitness, strength, weight management, nutrition and personalized coaching.", "/programs");

export default function Programs() {
  return (
    <main>
      <CommonHeroSection
        name="BEAST FIT GLOBAL Programs"
        title="Online Fitness, Nutrition & Wellness Programs"
        description="Explore personalized coaching for fitness, strength, weight management and nutrition. Programs pair practical guidance with support shaped around your goals and routine."
        image="/hero-section-02.png"
        imageAlt="Beast Fit Global fitness coaching team"
      />
      <ProgramShowcase layout="grid" columns={3} />
    </main>
  );
}

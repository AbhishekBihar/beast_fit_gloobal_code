import CommonHeroSection from "@/components/common/common-hero-section/common-hero-section";
import { ProgramShowcase } from "@/components/programs/program-show-case";
import React from "react";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Online Fitness & Nutrition Programs", "Browse Beast Fit Global programs for fitness, strength, weight management, nutrition and personalized coaching.", "/programs");

export default function Programs() {
  return (
    <>
      <CommonHeroSection
        name="Meet Our Team"
        title="Experts Who Inspire Your Transformation"
        description="Train with experienced professionals who bring knowledge, dedication and proven expertise to every step of your fitness journey."
        image="/hero-section-02.png"
        imageAlt="Beast Fit Global fitness coaching team"
      />
      <ProgramShowcase layout="grid" columns={3} />
    </>
  );
}

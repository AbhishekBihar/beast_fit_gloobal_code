// import { CoachShowcase } from "@/components/coach-section/meet-our-coaches";
import WhatsApp from "@/components/common/whats-app/whats-app";
import HeroSection from "@/components/hero-section/hero-section";
import OurImpact from "@/components/impact/our-impact";
import MembershipOptions from "@/components/membership/membership-options";
import { ProgramShowcase } from "@/components/programs/program-show-case";
import VideoStories from "./video-stories/video-stories-client";

export default function Home() {
  return (
    <>
      <WhatsApp />
      <main tabIndex={-1}>
        <HeroSection />
        <ProgramShowcase
          layout="scroll"
          heading="Explore Our Programs"
          subheading="Swipe to browse all available coaching and fitness tracks."
        />
        {/* <CoachShowcase
          layout="scroll"
          heading="Meet Our Expert Coaches"
          subheading="Learn from the best in the industry."
          columns={4}
          showStats={true}
          showViewAll={true}
        /> */}
        <OurImpact />
        <MembershipOptions layout="row" />
        <VideoStories/>
      </main>
    </>
  );
}

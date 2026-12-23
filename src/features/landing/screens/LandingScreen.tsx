import { HeroSection } from "@/features/landing/components/HeroSection";
import { WhySection } from "@/features/landing/components/WhySection";
import { MissionSection } from "@/features/landing/components/MissionSection";
import { ProgrammeSection } from "@/features/landing/components/ProgrammeSection";
import { RecruitmentSection } from "@/features/landing/components/RecruitmentSection";

export const LandingScreen = () => {
  return (
    <main>
      <HeroSection />
      <WhySection />
      <MissionSection />
      <ProgrammeSection />
      <RecruitmentSection />
    </main>
  );
};

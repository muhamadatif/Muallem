"use client";

import HeroSection from "./sections/HeroSection";
import HowItWorksSection from "./sections/HowItWorksSection";
import FaqSection from "./sections/FaqSection";

export default function LandingPage({ weeklyTeachers, jobs }: { weeklyTeachers: number; jobs?: React.ReactNode }) {
  return (
    <div id="top" className="overflow-hidden">
      <HeroSection weeklyTeachers={weeklyTeachers} />
      <HowItWorksSection />
      {jobs}
      <FaqSection />
    </div>
  );
}

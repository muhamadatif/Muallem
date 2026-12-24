"use client";

import HeroSection from "./sections/HeroSection";
import HowItWorksSection from "./sections/HowItWorksSection";
import FaqSection from "./sections/FaqSection";

export default function LandingPage({ weeklyTeachers }: { weeklyTeachers: number }) {
  return (
    <div id="top" className="overflow-hidden">
      <HeroSection weeklyTeachers={weeklyTeachers} />
      <HowItWorksSection />
      <FaqSection />
    </div>
  );
}

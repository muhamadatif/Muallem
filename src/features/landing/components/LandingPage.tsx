"use client";

import { useEffect } from "react";
import HeroSection from "./sections/HeroSection";
import HowItWorksSection from "./sections/HowItWorksSection";
import NeedTeacherSection from "./sections/NeedTeacherSection";
import BeTeacherSection from "./sections/BeTeacherSection";
import FaqSection from "./sections/FaqSection";

export default function LandingPage({ weeklyTeachers }: { weeklyTeachers: number }) {
  useEffect(() => {
    if ("scrollRestoration" in window.history)
      window.history.scrollRestoration = "manual";
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <div id="top" className="overflow-hidden">
      <HeroSection weeklyTeachers={weeklyTeachers} />
      <HowItWorksSection />
      <NeedTeacherSection />
      <BeTeacherSection />
      <FaqSection />
    </div>
  );
}

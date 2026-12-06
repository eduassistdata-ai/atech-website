"use client";

import { useState } from "react";
import { NavbarAndNotice } from "./NavbarAndNotice";
import { HeroSection } from "./HeroSection";
import { WorkSamplesSection } from "./WorkSamplesSection";
import { ImproveAndGeoSection } from "./ImproveAndGeoSection";
import { PricingSection } from "./PricingSection";
import { TeamAndProcessSection } from "./TeamAndProcessSection";
import { InquiryFormSection } from "./InquiryFormSection";
import { FaqAndFooter } from "./FaqAndFooter";

export function AtechPageClient() {
  const [selectedPlan, setSelectedPlan] = useState("");

  return (
    <div className="min-h-screen bg-[#0C0D10] text-[#FAF7F2]">
      <NavbarAndNotice />
      <main>
        <HeroSection />
        <WorkSamplesSection onSelectProjectInterest={setSelectedPlan} />
        <ImproveAndGeoSection />
        <PricingSection onSelectPlan={setSelectedPlan} />
        <TeamAndProcessSection />
        <InquiryFormSection
          selectedPlan={selectedPlan}
          onClearSelectedPlan={() => setSelectedPlan("")}
        />
      </main>
      <FaqAndFooter />
    </div>
  );
}

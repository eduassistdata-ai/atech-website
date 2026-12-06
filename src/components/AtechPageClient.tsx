"use client";

import { useState } from "react";
import { SmeBlueprint } from "@/data/atech";
import { NavbarAndNotice } from "./NavbarAndNotice";
import { HeroSection } from "./HeroSection";
import { WorkSamplesSection } from "./WorkSamplesSection";
import { WhyChooseUsSection } from "./WhyChooseUsSection";
import { NoWebsiteBlueprintSection } from "./NoWebsiteBlueprintSection";
import { ImproveAndGeoSection } from "./ImproveAndGeoSection";
import { PricingSection } from "./PricingSection";
import { TeamAndProcessSection } from "./TeamAndProcessSection";
import { InquiryFormSection } from "./InquiryFormSection";
import { FaqAndFooter } from "./FaqAndFooter";
import { MobileStickyBar } from "./MobileStickyBar";

export function AtechPageClient() {
  const [selectedPlan, setSelectedPlan] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);

  function handleSelectBlueprint(bp: SmeBlueprint) {
    setSelectedIndustry(bp.industryOption);
    setSelectedPlan(`First Website From Scratch — ${bp.label}`);
  }

  function handleToggleFeature(featureName: string) {
    setSelectedFeatures((prev) =>
      prev.includes(featureName)
        ? prev.filter((item) => item !== featureName)
        : [...prev, featureName]
    );
  }

  return (
    <div className="min-h-screen bg-[#0C0D10] text-[#FAF7F2]">
      <NavbarAndNotice />
      <main>
        <HeroSection />
        <WorkSamplesSection
          onSelectProjectInterest={(label) => {
            setSelectedIndustry("");
            setSelectedPlan(label);
          }}
        />
        <WhyChooseUsSection />
        <NoWebsiteBlueprintSection onSelectBlueprint={handleSelectBlueprint} />
        <ImproveAndGeoSection />
        <PricingSection
          selectedFeatures={selectedFeatures}
          onToggleFeature={handleToggleFeature}
          onSelectPlan={(planLabel) => {
            setSelectedIndustry("");
            setSelectedPlan(planLabel);
          }}
        />
        <TeamAndProcessSection />
        <InquiryFormSection
          selectedPlan={selectedPlan}
          selectedIndustry={selectedIndustry}
          selectedFeatures={selectedFeatures}
          onToggleFeature={handleToggleFeature}
          onClearSelection={() => {
            setSelectedPlan("");
            setSelectedIndustry("");
          }}
        />
      </main>
      <FaqAndFooter />
      <MobileStickyBar />
    </div>
  );
}

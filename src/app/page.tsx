"use client";

import { useState } from "react";
import { CONTENT, Lang } from "@/data/siteContent";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AudiencesSection } from "@/components/AudiencesSection";
import { PricingSection } from "@/components/PricingSection";
import { DigitalMailboxSection } from "@/components/DigitalMailboxSection";
import { StepsSection } from "@/components/StepsSection";
import { InsuranceSection } from "@/components/InsuranceSection";
import { FaqSection } from "@/components/FaqSection";
import { LocationSection } from "@/components/LocationSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("es");
  const t = CONTENT[lang];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar lang={lang} setLang={setLang} t={t} />
      <main className="flex-1">
        <HeroSection lang={lang} t={t} />
        <AudiencesSection t={t} />
        <PricingSection lang={lang} t={t} />
        <DigitalMailboxSection t={t} />
        <StepsSection t={t} />
        <InsuranceSection lang={lang} t={t} />
        <FaqSection t={t} />
        <LocationSection t={t} />
      </main>
      <Footer t={t} />
      <FloatingWhatsApp t={t} />
    </div>
  );
}

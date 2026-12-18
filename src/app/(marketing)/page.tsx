import { Hero } from "@/components/marketing/hero";
import { FocusStrip } from "@/components/marketing/focus-strip";
import { Mission } from "@/components/marketing/mission";
import { Ambition } from "@/components/marketing/ambition";
import { CapabilitiesSection } from "@/components/marketing/capabilities-section";
import { ResearchSection } from "@/components/marketing/research-section";
import { IntelligenceSection } from "@/components/marketing/intelligence-section";
import { LabsSection } from "@/components/marketing/labs-section";
import { Closing } from "@/components/marketing/closing";
import { getPublishedArticles } from "@/lib/content/articles";

export default function HomePage() {
  const articles = getPublishedArticles();

  return (
    <>
      <Hero />
      <FocusStrip />
      <Mission />
      <Ambition />
      <CapabilitiesSection />
      <ResearchSection />
      <IntelligenceSection articles={articles} />
      <LabsSection />
      <Closing />
    </>
  );
}

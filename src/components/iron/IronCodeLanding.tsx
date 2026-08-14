import { Nav } from "@/components/iron/Nav";
import { Hero } from "@/components/iron/Hero";
import { Reality, TheCode, Framework, Pillars } from "@/components/iron/StorySections";
import { Program, Results, Testimonials, Coach } from "@/components/iron/ProofSections";
import { Pricing, FAQ, Process, FinalCTA, Footer } from "@/components/iron/CloseSections";
import { ApplicationForm } from "@/components/iron/ApplicationForm";

export function IronCodeLanding({ cmsData }: { cmsData?: any }) {
  return (
    <div className="min-h-screen bg-carbon text-foreground">
      <Nav cmsData={cmsData} />
      <main>
        <Hero cmsData={cmsData} />
        <Reality cmsData={cmsData} />
        <TheCode cmsData={cmsData} />
        <Framework cmsData={cmsData} />
        <Pillars cmsData={cmsData} />
        <Program cmsData={cmsData} />
        <Results cmsData={cmsData} />
        <Testimonials cmsData={cmsData} />
        <Coach cmsData={cmsData} />
        <Pricing cmsData={cmsData} />
        <FAQ cmsData={cmsData} />
        <Process cmsData={cmsData} />
        <ApplicationForm cmsData={cmsData} />
        <FinalCTA cmsData={cmsData} />
      </main>
      <Footer cmsData={cmsData} />
    </div>
  );
}

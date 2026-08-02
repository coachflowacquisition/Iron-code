import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/iron/Nav";
import { Hero } from "@/components/iron/Hero";
import { Reality, TheCode, Framework, Pillars } from "@/components/iron/StorySections";
import { Program, Results, Testimonials, Coach } from "@/components/iron/ProofSections";
import { Pricing, FAQ, Process, FinalCTA, Footer, faqs } from "@/components/iron/CloseSections";
import { ApplicationForm } from "@/components/iron/ApplicationForm";

const TITLE = "Iron Code — 16-Week Transformation Program for Men";
const DESCRIPTION =
  "A by-application, 16-week transformation program for men who lead. Strength, discipline, purpose and brotherhood — measured weekly, not promised.";

import { getHomepageContent } from "@/utils/homepageContent";

export const Route = createFileRoute("/")({
  loader: async () => {
    return await getHomepageContent();
  },
  head: ({ loaderData }) => {
    const data = loaderData as Awaited<ReturnType<typeof getHomepageContent>>;
    // @ts-ignore - The API may return SEO data not typed in HomepageContent
    const title = data?.site?.seo?.metaTitle || TITLE;
    // @ts-ignore
    const description = data?.site?.seo?.metaDescription || DESCRIPTION;

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: "https://ironcode.app/" }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                name: "Iron Code",
                description,
                url: "https://ironcode.app/",
              },
              {
                "@type": "Course",
                name: title,
                description,
                provider: { "@type": "Organization", name: "Iron Code" },
                offers: [
                  { "@type": "Offer", name: "Forge", price: "4800", priceCurrency: "USD" },
                  { "@type": "Offer", name: "Command", price: "9600", priceCurrency: "USD" },
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: faqs.map(([q, a]) => ({
                  "@type": "Question",
                  name: q,
                  acceptedAnswer: { "@type": "Answer", text: a },
                })),
              },
            ],
          }),
        },
      ],
    };
  },
  component: IronCodeLanding,
});

function IronCodeLanding() {
  const cmsData = Route.useLoaderData();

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

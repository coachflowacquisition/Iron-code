import { Nav } from "@/components/iron/Nav";
import { Footer } from "@/components/iron/CloseSections";

export function IronCodePage({ cmsData, cmsHtml }: { cmsData?: any; cmsHtml: string }) {
  return (
    <div className="min-h-screen bg-carbon text-foreground">
      <Nav cmsData={cmsData} />
      <main className="mx-auto max-w-4xl px-6 py-32 lg:px-10">
        <div
          className="prose prose-invert prose-crimson max-w-none"
          dangerouslySetInnerHTML={{ __html: cmsHtml }}
        />
      </main>
      <Footer cmsData={cmsData} />
    </div>
  );
}

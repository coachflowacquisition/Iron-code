"use client";

import { useEffect, useState } from "react";
import type { HomepageContent } from "@/content/homepage";
import { DirectLandingRenderer } from "@/components/landing/DirectLandingRenderer";
import { WhatsAppWidget } from "@/components/landing/WhatsAppWidget";
import type { PageSection } from "@/components/admin/pages/types";
import { buildCmsPageHtml } from "@/utils/cmsPageHtml";

export type CmsPageContent = {
  sections: PageSection[];
};

type Props = {
  globalContent: HomepageContent;
  initialPage: CmsPageContent;
  slug?: string;
  title?: string;
  metaDescription?: string | null;
  updatedAt?: string | null;
  isBuilderPreview?: boolean;
};

export function CmsPageClient({
  globalContent,
  initialPage,
  slug,
  title,
  metaDescription,
  updatedAt,
  isBuilderPreview,
}: Props) {
  const [page, setPage] = useState<CmsPageContent>(initialPage);

  useEffect(() => {
    if (!isBuilderPreview) return;
    function onMessage(e: MessageEvent) {
      if (e.origin !== window.location.origin) return;
      const data = e.data as any;
      if (!data || data.type !== "coachflow_page_builder_preview") return;
      if (!data.page || !Array.isArray(data.page.sections)) return;
      setPage({ sections: data.page.sections as PageSection[] });
    }
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
    };
  }, [isBuilderPreview]);

  const sections = page.sections || [];
  const cmsHtml = buildCmsPageHtml({ slug, title, metaDescription, updatedAt, sections });

  return (
    <div className="flex flex-1 flex-col">
      <DirectLandingRenderer
        content={globalContent}
        cmsHtml={cmsHtml}
        context={isBuilderPreview ? "admin-preview" : "cms-subpage"}
      />
      <WhatsAppWidget content={globalContent} />
    </div>
  );
}

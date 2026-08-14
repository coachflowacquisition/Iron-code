// @ts-nocheck
import { createFileRoute, notFound } from "@tanstack/react-router";
import { IronCodePage } from "@/components/iron/IronCodePage";
import { getHomepageContent } from "@/utils/homepageContent";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { supabase as browserClient } from "@/lib/supabase/client";
import { buildCmsPageHtml } from "@/utils/cmsPageHtml";
import { toSections } from "@/components/admin/pages/types";

export const Route = createFileRoute("/p/$slug")({
  loader: async ({ params }) => {
    const slug = params.slug;
    const client = typeof document === "undefined" ? createServerSupabaseClient() : browserClient;
    if (!client) throw notFound();

    const [homepageRes, pageRes] = await Promise.all([
      getHomepageContent(),
      client
        .from("site_pages")
        .select("published_content, title, status, meta_title, meta_description")
        .eq("slug", slug)
        .maybeSingle(),
    ]);

    if (!pageRes.data || pageRes.data.status !== "published") {
      throw notFound();
    }

    return {
      cmsData: homepageRes,
      pageData: pageRes.data,
      slug,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { pageData } = loaderData;
    const title = pageData.meta_title || pageData.title;
    const desc = pageData.meta_description || "";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
      ],
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { cmsData, pageData, slug } = Route.useLoaderData();
  const sections = toSections(pageData.published_content);
  const cmsHtml = buildCmsPageHtml({ slug, sections });

  return <IronCodePage cmsData={cmsData} cmsHtml={cmsHtml} />;
}

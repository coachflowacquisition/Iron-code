import { MetadataRoute } from "next";
import { createServiceSupabaseClient } from "@/utils/supabase/serviceClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.coachflowacquisition.com";

  // Root landing page is always included
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
  ];

  // We check if database credentials are present
  const url = process.env["NEXT_PUBLIC_SUPABASE_URL"];
  const serviceRoleKey = process.env["SUPABASE_SERVICE_ROLE_KEY"];

  if (url && serviceRoleKey) {
    try {
      const supabase = createServiceSupabaseClient();
      const { data: pages, error } = await supabase
        .from("site_pages")
        .select("slug, updated_at")
        .eq("status", "published");

      if (!error && pages) {
        for (const page of pages) {
          routes.push({
            url: `${baseUrl}/p/${page.slug}`,
            lastModified: page.updated_at ? new Date(page.updated_at) : new Date(),
            changeFrequency: "weekly",
            priority: 0.8,
          });
        }
      }
    } catch (err) {
      console.error("Error generating dynamic sitemap from database:", err);
    }
  }

  // Fallback to default required pages if query failed or returned empty
  const defaultSlugs = ["privacy-policy", "terms-of-service", "contact"];
  for (const slug of defaultSlugs) {
    const hasSlug = routes.some((r) => r.url.endsWith(`/p/${slug}`));
    if (!hasSlug) {
      routes.push({
        url: `${baseUrl}/p/${slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  return routes;
}

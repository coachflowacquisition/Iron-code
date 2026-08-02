import { createClient } from "@supabase/supabase-js";
import { notFound } from "next/navigation";
import { CmsPageClient, type CmsPageContent } from "@/components/landing/CmsPageClient";
import { getPublishedGlobalConfig } from "@/utils/homepageContent";
import {
  getRequiredPageDefinition,
  isRequiredPageSlug,
  pageSections,
} from "@/content/requiredPages";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type Props = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function nonEmpty(v: string | null | undefined) {
  return v && v.trim().length ? v.trim() : null;
}

function toPageContent(v: unknown): CmsPageContent {
  return { sections: pageSections(v) } as any;
}

export default async function CmsPage({ params, searchParams }: Props) {
  const [{ slug: rawSlug }, resolvedSearchParams] = await Promise.all([
    params,
    searchParams || Promise.resolve({}),
  ]);
  const slug = (rawSlug || "").trim();
  const isBuilderPreview = String((resolvedSearchParams as any)?.builderPreview || "") === "true";
  const globalContent = await getPublishedGlobalConfig();

  const url = nonEmpty(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const anonKey = nonEmpty(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  if (!url || !anonKey) {
    if (isRequiredPageSlug(slug)) {
      const fallback = getRequiredPageDefinition(slug, globalContent);
      return (
        <CmsPageClient
          globalContent={globalContent}
          initialPage={fallback.content}
          slug={slug}
          title={fallback.title}
          metaDescription={fallback.metaDescription}
          isBuilderPreview={isBuilderPreview}
        />
      );
    }
    if (!isBuilderPreview) return notFound();
    return (
      <CmsPageClient
        globalContent={globalContent}
        initialPage={{ sections: [] }}
        slug={slug}
        isBuilderPreview
      />
    );
  }

  const supabase = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  const { data } = await supabase
    .from("site_pages")
    .select("slug, title, status, meta_description, published_content, published_at, updated_at")
    .eq("slug", slug)
    .maybeSingle();

  if (!data) {
    if (isRequiredPageSlug(slug)) {
      const fallback = getRequiredPageDefinition(slug, globalContent);
      return (
        <CmsPageClient
          globalContent={globalContent}
          initialPage={fallback.content}
          slug={slug}
          title={fallback.title}
          metaDescription={fallback.metaDescription}
          isBuilderPreview={isBuilderPreview}
        />
      );
    }
    if (!isBuilderPreview) return notFound();
    return (
      <CmsPageClient
        globalContent={globalContent}
        initialPage={{ sections: [] }}
        slug={slug}
        isBuilderPreview
      />
    );
  }

  if (String((data as any).status) !== "published" && !isBuilderPreview) {
    return notFound();
  }

  const initialPage = toPageContent((data as any).published_content);
  return (
    <CmsPageClient
      globalContent={globalContent}
      initialPage={initialPage}
      slug={slug}
      title={(data as any).title}
      metaDescription={(data as any).meta_description}
      updatedAt={(data as any).published_at || (data as any).updated_at}
      isBuilderPreview={isBuilderPreview}
    />
  );
}

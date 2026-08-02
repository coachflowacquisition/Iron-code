import { getRequiredPageDefinition, isRequiredPageSlug } from "@/content/requiredPages";
import type { PageSection } from "@/components/admin/pages/types";

type Args = {
  slug?: string;
  title?: string;
  metaDescription?: string | null;
  updatedAt?: string | null;
  sections: PageSection[];
};

function escapeHtml(value: unknown) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function pageDefaults(slug?: string) {
  if (slug && isRequiredPageSlug(slug)) {
    return getRequiredPageDefinition(slug);
  }
  return {
    title: slug ? slug.replaceAll("-", " ") : "Page",
    metaDescription: "Coachflow Acquisition",
  };
}

function displayDate(value?: string | null) {
  if (!value) return "May 2026";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "May 2026";
  return new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(date);
}

function pageEyebrow(slug?: string) {
  if (slug === "contact") return "Contact";
  if (slug === "privacy-policy" || slug === "terms-of-service") return "Legal";
  return "Page";
}

function sectionToHtml(section: PageSection, index: number) {
  const settings = (section.settings as any) || {};
  const title = String(settings.title || "").trim();
  const content = String(settings.content || "").trim();
  if (!title && !content) return "";
  return [
    `<article class="cf-cms-content-block" data-cf-section-index="${index + 1}">`,
    title ? `<h2>${escapeHtml(title)}</h2>` : "",
    content ? `<div class="cf-cms-block-body">${content}</div>` : "",
    "</article>",
  ].join("");
}

export function buildCmsPageHtml({ slug, title, metaDescription, updatedAt, sections }: Args) {
  const defaults = pageDefaults(slug);
  const pageTitle = String(title || defaults.title || "Page").trim();
  const intro = String(
    metaDescription || defaults.metaDescription || "Coachflow Acquisition",
  ).trim();
  const enabled = sections.filter((section) => section.enabled !== false);
  const body = enabled.map(sectionToHtml).filter(Boolean).join("\n");

  return `
<section class="cf-cms-page-shell" data-cf-page="${escapeHtml(slug || "")}">
  <div class="cf-cms-page-hero">
    <p class="cf-page-eyebrow">${escapeHtml(pageEyebrow(slug))}</p>
    <h1>${escapeHtml(pageTitle)}</h1>
    ${intro ? `<p class="cf-cms-page-intro">${escapeHtml(intro)}</p>` : ""}
    ${isRequiredPageSlug(slug || "") ? `<p class="cf-cms-page-date">Last updated ${escapeHtml(displayDate(updatedAt))}</p>` : ""}
  </div>
  <div class="cf-cms-document">
    ${body || `<article class="cf-cms-content-block"><p>No published content yet.</p></article>`}
  </div>
</section>`;
}

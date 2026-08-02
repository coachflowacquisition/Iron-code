import type { HomepageContent } from "@/content/homepage";

type SocialLinkV2 = NonNullable<HomepageContent["socialLinksV2"]>[number];
type SocialLinksV2 = NonNullable<HomepageContent["socialLinksV2"]>;

function normalizeSocialUrl(value: unknown) {
  return String(value || "").trim();
}

export function isValidSocialHref(value: string) {
  const href = normalizeSocialUrl(value);
  if (/^mailto:/i.test(href)) {
    return href
      .replace(/^mailto:/i, "")
      .trim()
      .includes("@");
  }
  return /^https?:\/\//i.test(href);
}

export function isPlaceholderSocialHref(platform: unknown, value: string) {
  const href = normalizeSocialUrl(value);
  if (!href) return true;
  if (/^mailto:/i.test(href)) return false;
  try {
    const url = new URL(href);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    const path = url.pathname.replace(/\/+$/, "");
    const key = String(platform || "")
      .trim()
      .toLowerCase();
    const placeholderHosts = new Set([
      "facebook.com",
      "instagram.com",
      "linkedin.com",
      "x.com",
      "twitter.com",
      "youtube.com",
      "tiktok.com",
      "telegram.org",
      "wa.me",
      "whatsapp.com",
    ]);
    if (placeholderHosts.has(host) && (path === "" || path === "/")) return true;
    return Boolean(key && placeholderHosts.has(host) && path.length <= 1);
  } catch {
    return true;
  }
}

function normalizeSocialCandidate(item: any): SocialLinkV2 | null {
  if (!item || typeof item !== "object") return null;
  const source =
    item.type === "social_link" && item.content && typeof item.content === "object"
      ? { id: item.id, ...item.content }
      : item;
  if (source.enabled !== true) return null;
  const platform = String(source.platform || source.id || source.label || "").trim();
  const url = normalizeSocialUrl(source.url || source.href);
  const id = String(source.id || item.id || platform || url).trim();
  if (!id || !url) return null;
  if (!isValidSocialHref(url)) return null;
  if (isPlaceholderSocialHref(platform, url)) return null;
  return {
    id,
    platform,
    label: String(source.label || platform || id).trim(),
    url,
    icon: source.icon || null,
    enabled: true,
  } as SocialLinkV2;
}

export function normalizePublicSocialLinks(...sources: unknown[]): SocialLinksV2 {
  const out: SocialLinkV2[] = [];
  const seen = new Set<string>();

  for (const source of sources) {
    if (!Array.isArray(source)) continue;
    for (const item of source) {
      const normalized = normalizeSocialCandidate(item);
      if (!normalized) continue;
      const key = `${String(normalized.platform || "").toLowerCase()}:${normalized.url.toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(normalized);
    }
  }

  return out as SocialLinksV2;
}

export function publicSocialSources(content: any): unknown[] {
  const footerSection = Array.isArray(content?.page?.sections)
    ? content.page.sections.find((section: any) => String(section?.type || "") === "footer")
    : null;

  return [
    content?.socialLinksV2,
    content?.footer?.socialLinksV2,
    content?.footer?.blocks,
    footerSection?.blocks,
  ];
}

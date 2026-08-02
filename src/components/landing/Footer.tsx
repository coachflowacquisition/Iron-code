import type { HomepageContent } from "@/content/homepage";
import type { PageSection } from "@/components/landing/sectionRegistry";
import { DynamicIcon } from "@/components/admin/ui/DynamicIcon";
import { MaterialIcon } from "@/components/admin/ui/MaterialIcon";
const Image = (props: any) => <img {...props} />;
import { normalizePublicSocialLinks, publicSocialSources } from "@/utils/socialLinks";

type Props = {
  content: HomepageContent;
  section?: PageSection;
};

export function Footer({ content, section }: Props) {
  const showSocial = (section?.settings as any)?.showSocial !== false;
  const socialV2 = normalizePublicSocialLinks(...publicSocialSources(content));
  const socialLegacy = (content.socialLinks || [])
    .filter((s) => s.href && s.href.trim().length)
    .filter((s) => isValidSocialHref(s.href))
    .filter((s) => !isPlaceholderSocialHref(s.label, s.href));
  const icon = content.footer.brandIcon;
  const iconUrl = icon?.type === "image" ? icon.url || "" : "";
  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <div className="footer-logo">
            {content.footer.showBrandIcon !== false &&
              (iconUrl ? (
                <Image
                  className="logo-img"
                  src={iconUrl}
                  alt="Coachflow Acquisition"
                  width={32}
                  height={32}
                  unoptimized
                />
              ) : (
                <div className="logo-dot" />
              ))}
            {renderBrandText(content.footer.brandText)}
          </div>

          <div className="footer-links">
            {content.footer.links
              .filter((l) => l.href && l.href.trim().length)
              .map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target={isExternalHref(l.href) ? "_blank" : undefined}
                  rel={isExternalHref(l.href) ? "noopener noreferrer" : undefined}
                >
                  {l.label}
                </a>
              ))}
          </div>

          {showSocial && (socialV2.length || socialLegacy.length) ? (
            <div className="cf-socials" aria-label="Social links">
              {socialV2.map((s) => (
                <a
                  key={s.id}
                  className="footer-social"
                  href={s.url}
                  target={isExternalHref(s.url) ? "_blank" : undefined}
                  rel={isExternalHref(s.url) ? "noopener noreferrer" : undefined}
                  aria-label={s.platform}
                >
                  <DynamicIcon
                    icon={s.icon || ({ type: "library", value: s.platform } as any)}
                    className="cf-social-icon"
                  />
                  <span className="cf-visually-hidden">{s.platform}</span>
                </a>
              ))}
              {socialLegacy.map((s, idx) => (
                <a
                  key={`${s.href}-${idx}`}
                  className="footer-social"
                  href={s.href}
                  target={isExternalHref(s.href) ? "_blank" : undefined}
                  rel={isExternalHref(s.href) ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                >
                  {s.icon?.type === "image" && s.icon.url ? (
                    <Image
                      className="cf-social-icon"
                      src={s.icon.url}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                    />
                  ) : s.icon?.type === "material" && s.icon.name ? (
                    <MaterialIcon
                      name={s.icon.name}
                      className="cf-social-icon"
                      aria-hidden="true"
                    />
                  ) : (
                    <span className="cf-social-text">{s.label}</span>
                  )}
                </a>
              ))}
            </div>
          ) : null}

          <div className="footer-copy">{content.footer.copyright}</div>
        </div>
      </div>
    </footer>
  );
}

function renderBrandText(text: string) {
  const parts = text.split(" ");
  if (parts.length >= 2) {
    const last = parts[parts.length - 1];
    const rest = parts.slice(0, -1).join(" ");
    return (
      <>
        {rest} <span>{last}</span>
      </>
    );
  }
  return text;
}

function isExternalHref(href: string) {
  return /^(https?:\/\/|mailto:|tel:)/i.test(href.trim());
}

function isValidSocialHref(href: string) {
  const value = href.trim();
  if (/^mailto:/i.test(value))
    return value
      .replace(/^mailto:/i, "")
      .trim()
      .includes("@");
  return /^https?:\/\//i.test(value);
}

function isPlaceholderSocialHref(platform: string, href: string) {
  const value = href.trim();
  if (!value || /^mailto:/i.test(value)) return false;
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    const path = url.pathname.replace(/\/+$/, "");
    const p = platform.trim().toLowerCase();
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
    return Boolean(p && placeholderHosts.has(host) && path.length <= 1);
  } catch {
    return true;
  }
}

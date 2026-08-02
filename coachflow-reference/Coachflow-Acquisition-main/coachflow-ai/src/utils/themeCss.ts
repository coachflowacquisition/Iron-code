import { homepageDefaults, type HomepageContent } from "@/content/homepage";
import {
  buildScopedTypographyScaleCss,
  buildTypographyScaleCss,
  defaultTypographyScale,
  typographyVarsForTier,
} from "@/utils/typographyScale";

function pickCssFont(value: unknown, fallback: string) {
  const v = typeof value === "string" ? value.trim() : "";
  return v.length ? v : fallback;
}

function themeDefaults() {
  return {
    enabled: false,
    colors: homepageDefaults.site.theme?.colors ||
      homepageDefaults.branding?.colors || {
        // Client HTML palette fallback
        primary: "#C9A84C",
        secondary: "#2E2E2E",
        accent: "#E8D5A3",
        background: "#0A0A0A",
        text: "#F5F2ED",
        surface: "#1A1A1A",
        border: "rgba(201,168,76,0.2)",
      },
    typography: {
      headingFont: homepageDefaults.site.theme?.typography?.headingFont || "var(--font-heading)",
      bodyFont: homepageDefaults.site.theme?.typography?.bodyFont || "var(--font-body)",
      scale: homepageDefaults.site.theme?.typography?.scale || defaultTypographyScale,
    },
  };
}

export function buildThemeCssVars(content: Partial<HomepageContent> | null | undefined) {
  const defaults = themeDefaults();
  const branding = content?.branding || defaults;
  const enabled = Boolean(branding.enabled ?? content?.site?.theme?.enabled);
  const source = enabled
    ? {
        colors: {
          ...defaults.colors,
          ...(branding.colors || {}),
        },
        typography: {
          ...defaults.typography,
          ...(branding.typography || {}),
        },
      }
    : defaults;

  const colors = source.colors;
  const typography = source.typography;
  const palette = {
    navy: (colors as any).navy || colors.background,
    navy2: (colors as any).navy2 || colors.secondary,
    navy3: (colors as any).navy3 || colors.surface,
    navy4: (colors as any).navy4 || "#1A2444",
    white: (colors as any).white || colors.text,
    muted: (colors as any).muted || "#8A8F9E",
    off: (colors as any).off || "#F0EDE6",
    gold: (colors as any).gold || colors.primary,
    gold2: (colors as any).gold2 || colors.accent,
    gold3: (colors as any).gold3 || "#F5CC6E",
    borderGold: (colors as any).borderGold || "rgba(201,152,42,0.18)",
    border2: (colors as any).border2 || colors.border,
  };
  const scale =
    ((content?.site as any)?.theme?.typography?.scale as any) ||
    ((content?.branding as any)?.typography?.scale as any) ||
    typography.scale ||
    defaultTypographyScale;

  return (
    `:root{--cf-primary:${colors.primary};--cf-secondary:${colors.secondary};--cf-accent:${colors.accent};--cf-bg:${colors.background};--cf-text:${colors.text};--cf-surface:${colors.surface};--cf-border:${colors.border};--cf-font-heading:${pickCssFont(typography.headingFont, defaults.typography.headingFont)};--cf-font-body:${pickCssFont(typography.bodyFont, defaults.typography.bodyFont)};--cf-font-serif:var(--font-serif);--cf-navy:${palette.navy};--cf-navy2:${palette.navy2};--cf-navy3:${palette.navy3};--cf-navy4:${palette.navy4};--cf-white:${palette.white};--cf-muted:${palette.muted};--cf-off:${palette.off};--cf-gold:${palette.gold};--cf-gold2:${palette.gold2};--cf-gold3:${palette.gold3};--cf-border-gold:${palette.borderGold};--cf-border2:${palette.border2};--color-primary:${colors.primary};--color-secondary:${colors.secondary};--color-accent:${colors.accent};--color-background:${colors.background};--color-text:${colors.text};--color-surface:${colors.surface};--color-border:${colors.border};}` +
    buildTypographyScaleCss(scale)
  );
}

function directLandingPaletteCss(colors: ReturnType<typeof themeDefaults>["colors"]) {
  const palette = {
    black: (colors as any).black || (colors as any).navy || colors.background || "#0A0A0A",
    white: (colors as any).white || colors.text || "#F5F2ED",
    gold: (colors as any).gold || colors.primary || "#C9A84C",
    goldLight: (colors as any).goldLight || (colors as any).gold2 || colors.accent || "#E8D5A3",
    goldDim: (colors as any).goldDim || (colors as any).gold3 || "#8A6F32",
    charcoal: (colors as any).charcoal || colors.surface || "#1A1A1A",
    mid: (colors as any).mid || colors.secondary || "#2E2E2E",
    muted: (colors as any).muted || "#6B6B6B",
    border: (colors as any).borderGold || colors.border || "rgba(201,168,76,0.2)",
    borderSubtle: (colors as any).border2 || "rgba(255,255,255,0.06)",
  };

  return [
    `--black:${palette.black}`,
    `--white:${palette.white}`,
    `--gold:${palette.gold}`,
    `--gold-light:${palette.goldLight}`,
    `--gold-dim:${palette.goldDim}`,
    `--charcoal:${palette.charcoal}`,
    `--mid:${palette.mid}`,
    `--muted:${palette.muted}`,
    `--border:${palette.border}`,
    `--border-subtle:${palette.borderSubtle}`,
  ].join(";");
}

export function buildDirectLandingThemeCss(
  content: Partial<HomepageContent> | null | undefined,
  selector = ".cf-rebuilt-shell",
) {
  const defaults = themeDefaults();
  const branding = content?.branding || defaults;
  const enabled = Boolean(branding.enabled ?? content?.site?.theme?.enabled);
  const source = enabled
    ? {
        colors: {
          ...defaults.colors,
          ...(branding.colors || {}),
        },
        typography: {
          ...defaults.typography,
          ...(branding.typography || {}),
        },
      }
    : defaults;
  const typography = source.typography;
  const scale =
    ((content?.site as any)?.theme?.typography?.scale as any) ||
    ((content?.branding as any)?.typography?.scale as any) ||
    typography.scale ||
    defaultTypographyScale;

  const paletteCss = directLandingPaletteCss(source.colors);
  const fontCss = `--cf-font-heading:${pickCssFont(typography.headingFont, defaults.typography.headingFont)};--cf-font-body:${pickCssFont(typography.bodyFont, defaults.typography.bodyFont)};--cf-font-serif:var(--font-serif);`;
  const baseVars = `${selector}{${paletteCss};${fontCss}}`;
  const scopedScale = buildScopedTypographyScaleCss(scale, selector);
  const previewScale =
    `${selector}[data-cf-preview-device="mobile"]{${typographyVarsForTier(scale, "mobile")}}` +
    `${selector}[data-cf-preview-device="tablet"]{${typographyVarsForTier(scale, "tablet")}}` +
    `${selector}[data-cf-preview-device="desktop"]{${typographyVarsForTier(scale, "desktopLarge")}}`;

  return `${baseVars}${scopedScale}${previewScale}
${selector}{font-family:var(--cf-font-body), 'DM Sans', sans-serif;font-size:var(--font-size-body);line-height:1.6;}
${selector} .hero h1{font-family:var(--cf-font-heading), sans-serif !important;font-size:var(--font-size-h1) !important;line-height:0.9 !important;letter-spacing:-0.02em !important;text-transform:uppercase !important;}
${selector} .section-title{font-family:var(--cf-font-heading), sans-serif !important;font-size:var(--font-size-h2) !important;line-height:1.0 !important;letter-spacing:-0.01em !important;text-transform:uppercase !important;}
${selector} .founder-name{font-family:var(--cf-font-heading), sans-serif !important;font-size:var(--font-size-h3) !important;line-height:1.05 !important;text-transform:uppercase !important;}
${selector} .honest-quote,${selector} .founder-quote{font-family:var(--cf-font-serif), serif !important;font-style:italic !important;}
${selector} .honest-quote{font-size:var(--font-size-h3) !important;line-height:1.4 !important;}
${selector} .founder-quote{font-size:var(--font-size-h3) !important;line-height:1.22 !important;}
${selector} .tier-price-num{font-family:var(--cf-font-heading), sans-serif !important;font-size:var(--font-size-h2) !important;line-height:1 !important;}
${selector} .promise-num{font-family:var(--cf-font-heading), sans-serif !important;font-size:var(--font-size-h3) !important;line-height:1 !important;}
${selector} .hero-sub,${selector} .section-body,${selector} .founder-body,${selector} .honest-body,${selector} .tier-desc,${selector} .step-body,${selector} .promise-body,${selector} .form-subtitle,${selector} .form-disclaimer{font-size:var(--font-size-body) !important;line-height:1.6 !important;}
${selector} .nav-links a,${selector} .nav-cta,${selector} .hero-tag,${selector} .section-tag,${selector} .founder-label,${selector} .founder-title,${selector} .trust-item,${selector} .form-promise-item,${selector} label,${selector} input,${selector} select,${selector} textarea,${selector} .footer-links,${selector} .footer-copy{font-size:var(--font-size-small) !important;letter-spacing:0.02em !important;}
${selector} .btn-primary,${selector} .btn-ghost,${selector} .tier-cta,${selector} .form-submit{font-family:var(--cf-font-body), sans-serif !important;font-size:var(--font-size-small) !important;font-weight:500 !important;text-transform:uppercase !important;letter-spacing:0.05em !important;}
${selector} #founder{position:relative;overflow:hidden;background:radial-gradient(circle at 20% 30%, rgba(201,168,76,0.05) 0%, transparent 60%), radial-gradient(circle at 80% 70%, rgba(201,168,76,0.03) 0%, transparent 60%), var(--black) !important;border-bottom:1px solid rgba(201,168,76,0.12) !important;}
${selector} .founder{grid-template-columns:minmax(260px,340px) minmax(0,1fr) !important;gap:clamp(3rem,6vw,5rem) !important;align-items:start !important;}
${selector} .founder-identity-card{align-self:start !important;border:1px solid rgba(201,168,76,0.26) !important;border-radius:12px !important;background:linear-gradient(135deg, rgba(255,255,255,0.04), rgba(201,168,76,0.02)), rgba(10,10,10,0.85) !important;box-shadow:0 30px 90px rgba(0,0,0,0.65), 0 0 25px rgba(201,168,76,0.08), inset 0 1px 0 rgba(255,255,255,0.05) !important;padding:2.75rem 2rem 2.5rem !important;transition:all 0.3s ease;position:sticky !important;top:6.5rem !important;}
${selector} .founder-identity-card:hover{border-color:rgba(201,168,76,0.45) !important;box-shadow:0 35px 100px rgba(0,0,0,0.7), 0 0 35px rgba(201,168,76,0.14), inset 0 1px 0 rgba(255,255,255,0.08) !important;}
${selector} .founder-story-card{position:relative !important;align-self:start !important;border:1px solid rgba(201,168,76,0.2) !important;border-radius:12px !important;background:linear-gradient(150deg, rgba(255,255,255,0.035), rgba(255,255,255,0.01)), rgba(8,8,8,0.7) !important;box-shadow:0 30px 85px rgba(0,0,0,0.55), 0 0 30px rgba(201,168,76,0.05), inset 0 1px 0 rgba(255,255,255,0.04) !important;padding:clamp(2.25rem,4.5vw,3.5rem) !important;overflow:hidden !important;transition:all 0.3s ease;}
${selector} .founder-story-card:hover{border-color:rgba(201,168,76,0.35) !important;box-shadow:0 35px 95px rgba(0,0,0,0.6), 0 0 40px rgba(201,168,76,0.1), inset 0 1px 0 rgba(255,255,255,0.06) !important;}
${selector} .founder-story-card::before{content:"";position:absolute;top:0;left:clamp(2.25rem,4.5vw,3.5rem);right:clamp(2.25rem,4.5vw,3.5rem);height:1px;background:linear-gradient(90deg, transparent, rgba(201,168,76,0.55), transparent);pointer-events:none;}
${selector} .founder-avatar-wrap{position:relative;width:clamp(142px,13vw,168px) !important;height:clamp(142px,13vw,168px) !important;margin:0 auto 1.85rem !important;}
${selector} .founder-avatar-wrap::before,${selector} .founder-avatar-wrap::after{content:"";position:absolute;inset:-11px;border-radius:999px;border:1px solid rgba(201,168,76,0.32);pointer-events:none;transition:all 0.3s ease;}
${selector} .founder-avatar-wrap::after{inset:-22px;border-color:rgba(232,213,163,0.11);box-shadow:0 0 75px rgba(201,168,76,0.22);background:radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%);}
${selector} .founder-identity-card:hover .founder-avatar-wrap::before{border-color:rgba(201,168,76,0.5) !important;transform:scale(1.02);}
${selector} .founder-avatar{width:100% !important;height:100% !important;overflow:hidden !important;background:radial-gradient(circle at 35% 20%, rgba(232,213,163,0.28), transparent 45%), linear-gradient(145deg, var(--charcoal), var(--mid)) !important;border:3px solid rgba(232,213,163,0.92) !important;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.08), 0 25px 65px rgba(0,0,0,0.58), 0 0 0 8px rgba(201,168,76,0.1) !important;font-size:clamp(3.2rem,5vw,4.8rem) !important;}
${selector} .founder-avatar.has-image{padding:0;color:transparent;}
${selector} .founder-avatar.has-image img{display:block;width:100%;height:100%;object-fit:cover;border-radius:inherit;}
${selector} .founder-quote{margin-bottom:2rem !important;padding-left:1.5rem !important;border-left:3px solid rgba(201,168,76,0.85) !important;font-style:italic !important;color:var(--white) !important;}
${selector} .founder-body p:last-child{margin-top:1.6rem !important;color:rgba(245,242,237,0.95) !important;font-weight:600 !important;}
${selector} .cf-cms-page{background:var(--black);min-height:50vh;padding:0;}
${selector} .cf-cms-page-shell{position:relative;padding:clamp(7rem,9vw,9rem) 1.5rem clamp(5rem,8vw,7rem);background:linear-gradient(180deg, rgba(255,255,255,.012), rgba(255,255,255,0) 18rem),var(--black);}
${selector} .cf-cms-page-hero{width:min(100%,900px);margin:0 auto 3rem;text-align:left;}
${selector} .cf-cms-page-hero h1{margin:0;color:var(--white);font-family:var(--cf-font-heading),sans-serif;font-size:var(--font-size-h1);line-height:.92;text-transform:uppercase;}
${selector} .cf-page-eyebrow{display:inline-flex;margin:0 0 1rem;padding:.42rem .85rem;border:1px solid rgba(201,168,76,.28);background:rgba(201,168,76,.08);color:var(--gold-light);font-size:var(--font-size-small);letter-spacing:.14em;text-transform:uppercase;}
${selector} .cf-cms-page-intro{width:min(100%,680px);margin:1.1rem 0 0;color:rgba(245,242,237,.72);font-size:var(--font-size-body);line-height:1.7;}
${selector} .cf-cms-page-date{margin:1rem 0 0;color:var(--gold-light);font-size:var(--font-size-small);letter-spacing:.12em;text-transform:uppercase;}
${selector} .cf-cms-document{width:min(100%,900px);margin:0 auto;display:grid;gap:1rem;}
${selector} .cf-cms-content-block{position:relative;border:1px solid rgba(201,168,76,.13);border-left:2px solid rgba(201,168,76,.58);background:rgba(255,255,255,.035);padding:clamp(1.35rem,4vw,2.35rem);box-shadow:0 14px 46px rgba(0,0,0,.18);}
${selector} .cf-cms-content-block h2{margin:0 0 .9rem;color:var(--white);font-family:var(--cf-font-heading),sans-serif;font-size:var(--font-size-h4);line-height:1.05;text-transform:uppercase;letter-spacing:.02em;}
${selector} .cf-cms-block-body{color:rgba(245,242,237,.74);font-size:var(--font-size-body);line-height:1.75;}
${selector} .cf-cms-block-body > * + *{margin-top:1rem;}
${selector} .cf-cms-block-body ul,${selector} .cf-cms-block-body ol{padding-left:1.2rem;}
${selector} .cf-cms-block-body li + li{margin-top:.55rem;}
${selector} .cf-cms-block-body a{color:var(--gold-light);text-decoration:underline;text-underline-offset:4px;}
${selector} .cf-cms-block-body strong{color:var(--white);font-weight:600;}
${selector} .cf-legal-note{margin-top:1.5rem;padding:1rem 1.1rem;border:1px solid rgba(201,168,76,.18);border-left:2px solid var(--gold);background:rgba(201,168,76,.07);color:rgba(245,242,237,.72);}
${selector} .cf-cta-link{display:inline-flex;align-items:center;justify-content:center;padding:.8rem 1.15rem;border:1px solid rgba(201,168,76,.7);background:rgba(201,168,76,.09);color:var(--gold-light);text-decoration:none;text-transform:uppercase;letter-spacing:.08em;font-size:var(--font-size-small);}
${selector} .cf-cta-link:hover{background:var(--gold);color:var(--black);}
@media (max-width: 760px){${selector} .founder{grid-template-columns:1fr !important;gap:2rem !important;} ${selector} .founder-identity-card{position:relative !important;top:auto !important;padding:2rem 1.35rem !important;} ${selector} .founder-story-card{padding:1.5rem !important;} ${selector} .founder-avatar-wrap{width:132px !important;height:132px !important;} ${selector} .founder-quote{font-size:var(--font-size-h3) !important;line-height:1.28 !important;}}
@media (max-width: 640px){${selector} .cf-cms-page-shell{padding:6.25rem 1rem 4rem;} ${selector} .cf-cms-page-hero{text-align:left;} ${selector} .cf-cms-content-block{padding:1.25rem;} ${selector} .cf-cms-page-hero h1{font-size:var(--font-size-h1);}}
${selector} .trust-strip{position:relative !important;display:flex !important;align-items:stretch !important;justify-content:center !important;gap:1rem !important;padding:2.25rem 4rem !important;overflow-x:auto !important;border-bottom:1px solid rgba(201,168,76,0.11) !important;background:radial-gradient(circle at 50% 50%, rgba(201,168,76,0.13), transparent 58%),linear-gradient(180deg, rgba(255,255,255,0.012), rgba(255,255,255,0)),var(--black) !important;scrollbar-width:thin;scrollbar-color:rgba(201,168,76,0.35) transparent;}
${selector} .trust-item{position:relative !important;flex:1 1 0 !important;min-width:205px !important;max-width:245px !important;display:flex !important;align-items:center !important;gap:1rem !important;padding:1rem 1.15rem !important;border:1px solid rgba(201,168,76,0.2) !important;border-radius:8px !important;background:linear-gradient(135deg, rgba(255,255,255,0.035), rgba(201,168,76,0.025)),rgba(20,20,20,0.9) !important;box-shadow:0 16px 42px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.035) !important;color:rgba(245,242,237,0.72) !important;letter-spacing:0 !important;}
${selector} .trust-item::before{content:"handshake" !important;position:relative !important;z-index:1 !important;flex:0 0 2.5rem !important;width:2.5rem !important;height:2.5rem !important;display:grid !important;place-items:center !important;border-radius:999px !important;color:var(--gold-light) !important;background:rgba(201,168,76,0.08) !important;font-family:"Material Symbols Outlined" !important;font-size:2rem !important;font-weight:normal !important;line-height:1 !important;letter-spacing:normal !important;text-transform:none !important;white-space:nowrap !important;direction:ltr !important;font-feature-settings:"liga" !important;-webkit-font-feature-settings:"liga" !important;}
${selector} .trust-item:nth-child(2)::before{content:"groups" !important;} ${selector} .trust-item:nth-child(3)::before{content:"shield" !important;} ${selector} .trust-item:nth-child(4)::before{content:"offline_bolt" !important;} ${selector} .trust-item:nth-child(5)::before{content:"link_off" !important;}
${selector} .trust-item::after{content:"" !important;position:absolute !important;inset:0 !important;border-radius:inherit !important;background:radial-gradient(circle at 16% 20%, rgba(201,168,76,0.09), transparent 45%) !important;pointer-events:none !important;}
${selector} #founder{position:relative !important;overflow:hidden !important;padding:clamp(5.25rem,8vw,7.25rem) 1.5rem !important;border-bottom:1px solid rgba(201,168,76,0.12) !important;background:radial-gradient(circle at 28% 42%, rgba(201,168,76,0.11) 0%, transparent 32rem),radial-gradient(circle at 82% 62%, rgba(201,168,76,0.05) 0%, transparent 30rem),var(--black) !important;}
${selector} .founder{position:relative !important;isolation:isolate !important;display:grid !important;grid-template-columns:minmax(240px,0.82fr) minmax(0,1.55fr) !important;gap:clamp(2.5rem,5vw,4rem) !important;align-items:center !important;width:min(100%,1120px) !important;max-width:1120px !important;margin:0 auto !important;padding:clamp(2rem,4.5vw,3.25rem) !important;border:1px solid rgba(201,168,76,0.22) !important;border-radius:22px !important;background:radial-gradient(circle at 22% 35%, rgba(201,168,76,0.12), transparent 18rem),linear-gradient(135deg, rgba(255,255,255,0.045), rgba(201,168,76,0.018) 42%, rgba(255,255,255,0.015)),rgba(22,22,22,0.96) !important;box-shadow:0 34px 110px rgba(0,0,0,0.62),0 0 96px rgba(201,168,76,0.12),inset 0 1px 0 rgba(255,255,255,0.05) !important;}
${selector} .founder::before{content:"" !important;position:absolute !important;inset:0 !important;border:1px solid rgba(201,168,76,0.28) !important;border-radius:inherit !important;transform:translate(10px,10px) !important;z-index:-2 !important;pointer-events:none !important;}
${selector} .founder::after{content:"" !important;position:absolute !important;inset:1px !important;border-radius:inherit !important;background:linear-gradient(90deg, transparent, rgba(201,168,76,0.08), transparent),radial-gradient(circle at 18% 28%, rgba(201,168,76,0.13), transparent 18rem) !important;opacity:0.65 !important;z-index:-1 !important;pointer-events:none !important;}
${selector} .founder-identity-card{position:relative !important;top:auto !important;align-self:center !important;display:flex !important;flex-direction:column !important;align-items:center !important;min-width:0 !important;padding:0 !important;border:0 !important;background:transparent !important;box-shadow:none !important;text-align:center !important;overflow:visible !important;}
${selector} .founder-identity-card:hover{border-color:transparent !important;box-shadow:none !important;} ${selector} .founder-identity-card::before,${selector} .founder-identity-card::after{content:none !important;}
${selector} .founder-label{display:inline-flex !important;align-items:center !important;justify-content:center !important;color:var(--gold-light) !important;background:rgba(201,168,76,0.08) !important;padding:0.48rem 1.05rem !important;margin:0 0 2rem !important;border-color:rgba(201,168,76,0.3) !important;}
${selector} .founder-avatar-wrap{width:clamp(168px,18vw,224px) !important;height:clamp(168px,18vw,224px) !important;margin:0 auto 1.75rem !important;}
${selector} .founder-avatar-wrap::before{inset:-18px !important;border:0 !important;background:rgba(201,168,76,0.2) !important;filter:blur(28px) !important;} ${selector} .founder-avatar-wrap::after{inset:-7px !important;border:1px solid rgba(201,168,76,0.65) !important;background:linear-gradient(180deg, rgba(232,213,163,0.9), rgba(138,111,50,0.75)) !important;box-shadow:inset 0 0 22px rgba(0,0,0,0.75) !important;}
${selector} .founder-avatar{z-index:2 !important;border:6px solid var(--black) !important;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.08),0 0 0 2px rgba(232,213,163,0.55),0 28px 70px rgba(0,0,0,0.62) !important;font-size:clamp(3.6rem,6vw,5.5rem) !important;}
${selector} .founder-avatar.has-image{padding:0 !important;color:transparent !important;} ${selector} .founder-name{letter-spacing:0.04em !important;margin-bottom:0.45rem !important;} ${selector} .founder-title{max-width:15.5rem !important;color:rgba(245,242,237,0.58) !important;}
${selector} .founder-story-card{align-self:center !important;padding:0 !important;border:0 !important;background:transparent !important;box-shadow:none !important;overflow:visible !important;} ${selector} .founder-story-card:hover{border-color:transparent !important;box-shadow:none !important;} ${selector} .founder-story-card::before{content:none !important;}
${selector} .founder-quote{padding-left:1.65rem !important;border-left:2px solid rgba(201,168,76,0.9) !important;} ${selector} .founder-body strong{font-weight:600 !important;} ${selector} .founder-body p:last-child{color:rgba(245,242,237,0.95) !important;font-weight:600 !important;margin-top:1.6rem !important;padding:0 !important;border:0 !important;display:block !important;}
@media (max-width: 980px){${selector} .trust-strip{justify-content:flex-start !important;padding:1.75rem 1.5rem !important;} ${selector} .founder{grid-template-columns:1fr !important;gap:2.75rem !important;width:min(100%,680px) !important;} ${selector} .founder-story-card{text-align:left !important;}}
@media (max-width: 640px){${selector} .trust-strip{flex-direction:column !important;overflow:visible !important;padding:1.5rem !important;} ${selector} .trust-item{width:100% !important;max-width:none !important;min-width:0 !important;} ${selector} #founder{padding:4rem 1rem !important;} ${selector} .founder{padding:2rem 1.25rem !important;border-radius:18px !important;} ${selector} .founder::before{transform:translate(6px,6px) !important;} ${selector} .founder-avatar-wrap{width:152px !important;height:152px !important;} ${selector} .founder-quote{padding-left:1.1rem !important;}}`;
}

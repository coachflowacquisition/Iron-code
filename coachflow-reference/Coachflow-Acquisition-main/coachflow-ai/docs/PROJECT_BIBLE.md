# PROJECT BIBLE: Coachflow Acquisition

> [!IMPORTANT]
> This is the single source of truth for all AI-assisted development on the Coachflow Acquisition project. Every session MUST start by reading this file before coding.

## Project Metadata

- **Project Name:** Coachflow Acquisition
- **Live URL:** [https://coachflow-a1.vercel.app/](https://coachflow-a1.vercel.app/)
- **Admin URL:** [https://coachflow-a1.vercel.app/admin](https://coachflow-a1.vercel.app/admin)
- **Repository:** `mudasarimamofficial/Coch-Flow-Trae.git`
- **Active Production Source Branch:** `main` (the Jules branch `jules-16092084384943333757-151741d0` was restored locally first, then fast-forwarded into `main` for production deployment.)
- **Default Presets:** WhatsApp: `+923076336317` (previously `+923191106310`), Instagram: `https://www.instagram.com/coachflow_acquisition/`
- **Restored Production SHA Before Final Polish:** `72090e624b77c89f8a61805ba58112de33a5b697`
- **Latest Verified Production SHA:** verify the current deployed commit at `/api/health`; exact final SHA is recorded in the delivery report because a commit cannot contain its own final SHA.

## May 23, 2026 Final Restoration Audit

- Local project was restored by backing up the existing `Coch-Flow-Trae` folder and cloning `https://github.com/mudasarimamofficial/Coch-Flow-Trae.git` fresh into `C:\Users\mudas\Desktop\Coach Flow Development\Coch-Flow-Trae`.
- Starting production health SHA for this audit was `4a834e6a89dee9ff3b2d086b7bf441d9e5fd5d0d`; fresh `main` was ahead at `e8f4437c251ce64565a899a0378a6a41b28ffae4`.
- The newer `e8f4437` founder polish commit was kept, but its static template CSS was repaired before deployment because an accidental duplicate NAV/HERO block had been inserted inside an unfinished `.divider` rule.
- Legacy seed content was neutralized so fresh setups do not seed fake Instagram/YouTube/X links or placeholder WhatsApp phone numbers.
- Final production SHA for this audit must be checked at `/api/health` after the final deployment and copied into the delivery report.

## May 23, 2026 Trust Strip And Founder Final Polish

- This polish started from verified production SHA `78364f9f029548e0648817dfd229260773c7abed`.
- The trust strip was upgraded into a premium dark/bronze feature-card row while preserving the existing `rebuilt.trustStrip.items` admin data path. Builder text edits still update preview, draft, publish, and live through `attachLandingBootstrap`.
- Trust strip icons are presentation-only Material Symbols mapped by card position in CSS. The editable source of truth remains the existing five text lines in Builder so existing production content is not migrated or overwritten.
- The founder section was upgraded into a single premium editorial card with an offset gold border, left profile column, large glowing double-ring avatar, and right story/quote column.
- Founder content remains fully dynamic through `rebuilt.founder`: `label`, `avatarText`, `image.url`, `image.alt`, `name`, `title`, `quote`, and `paragraphs`.
- Keep `public/coachflow-rebuilt-1.html`, `src/utils/themeCss.ts`, and the admin preview overrides in `src/components/landing/DirectLandingRenderer.tsx` in sync for trust/founder visual changes.
- Do not replace these sections with static-only HTML. Any future visual polish must preserve Builder editability, section enable/disable, reorder behavior, section background controls, and mobile background overrides.

## Core Architecture

- The public homepage (`/`) is iframe-free and must stay iframe-free.
- `DirectLandingRenderer` renders `public/coachflow-rebuilt-1.html` with scoped dynamic content.
- Supabase published content is the production source of truth.
- Code defaults in `src/content/homepage.ts` are fallback/initial-seed values only.
- The current landing preset is `landing_html_v1`; do not switch production content back to classic/legacy schemas.

## Persistence Rules

- `homepage_content` is the published homepage source of truth and the canonical global public config for social links, WhatsApp, and brand settings.
- `getPublishedGlobalConfig` is the canonical public global source.
- Public rendering must not use `homepageDefaults` social fallback.
- Homepage and `/p` pages must share global config.
- Footer/social/WhatsApp are global and admin-controlled.
- Public pages must NOT use requiredPages/default social data.
- Social and WhatsApp rendering must use normalized published global config only.
- Code defaults must not include fake social profile URLs. If no social link is configured, render no social icons.
- Direct template footer rendering must use normalized public social links collected from top-level `socialLinksV2`, `footer.socialLinksV2`, `footer.blocks`, and the footer section inside `page.sections`; raw placeholder roots such as `https://youtube.com/` or disabled social blocks must never render publicly.
- Future seed/default content must keep `socialLinks` and `socialLinksV2` empty unless a real owner-approved profile URL is supplied.
- `homepage_content_drafts` stores the current homepage draft and its `published_updated_at` base.
- `homepage_content_versions` snapshots the previous published homepage before replacement.
- Defaults or presets must never overwrite existing production rows automatically.
- Builder save updates only the homepage draft.
- Builder publish promotes the current draft and must detect stale published content.
- Settings save patches only settings/theme/icon fields onto the latest homepage row and existing draft.
- Advanced JSON saves the canonical current schema only and publishes through the conflict-checked draft flow.
- Custom Code patches only `site.customCss` and `site.customJs`; it must not replace the whole homepage from a stale local snapshot.
- Pages save/publish affects only the selected page; publish snapshots the previous published page in `site_page_versions`.
- Load preset/reset actions must be explicit user actions and must preserve custom code/media where intended.

## Admin Boundaries

- Builder owns landing section content, backgrounds, social/footer controls, WhatsApp, pricing, application copy, and founder content/image.
- Settings owns admin email, Resend sender settings, brand icon toggles, palette, and typography scale.
- Pages owns `site_pages` draft/published content for legal/contact/CMS pages.
- Advanced JSON is for expert recovery/inspection only; normal users should use Builder, Settings, and Pages.
- Custom Code is advanced-only and must stay isolated to custom CSS/JS fields.

## Current Client-Critical Features

- Correct visible brand spelling is **Coachflow Acquisition**.
- Public homepage iframe count must remain `0`.
- Pages must remain available at `/admin/pages` and `/p/privacy-policy`, `/p/terms-of-service`, `/p/contact`.
- Founder image/avatar is editable from the Builder founder inspector.
- Founder section is a premium editorial layout: pill-style "Who Is Behind This" kicker, larger circular portrait (142-168px) with double gold ring + soft glow, sticky compact profile card on desktop, padded story-card with gold-bar quote. The two columns align at the top, never stretch to match height, and on mobile stack with the profile card first.
- Founder polish is implemented in both `public/coachflow-rebuilt-1.html` and `src/utils/themeCss.ts`; keep both in sync because the static template is scoped by `DirectLandingRenderer` and then reinforced by dynamic theme CSS.
- Typography scale is controlled from Settings and flows through CSS variables in `src/utils/themeCss.ts` and `src/utils/typographyScale.ts`.
- Privacy Policy, Terms of Service, and Contact render through the clean premium CMS page shell in `src/utils/cmsPageHtml.ts`; the public page hero should use a simple branded eyebrow such as `Legal` or `Contact`, not placeholder copy like `Required page`.
- Required page defaults live in `src/content/requiredPages.ts` and must be saved into `site_pages` when rows are missing or placeholder-only.

## Admin Builder Draft Behavior

- The Builder loads the **published live content by default** on every open/reload. The user never sees a stale draft as if it were live.
- If an unpublished draft exists in `homepage_content_drafts`, an amber banner appears at the top of the Builder with three explicit options: **Continue draft** (switch view to draft), **Discard draft** (delete the saved draft), or do nothing (preserve the draft, keep viewing published).
- The Publish and Save buttons are disabled while the Builder is in published view to prevent publishing or saving hidden content.
- Making any edit while in published view automatically promotes to draft view; from there the auto-save debounce writes the draft.
- The realtime subscription updates `draft`/`draftUpdatedAt`/`publishedUpdatedAt` without clobbering the user's chosen view.
- Backup snapshots are written to `homepage_content_versions` on explicit save and on publish, so previous drafts remain recoverable from the Backups menu.

## Subpage Hash Navigation

- Subpage anchors `href="#…"` in the rendered template and CMS body are rewritten to `/#…` so a click navigates from `/p/contact`, `/p/privacy-policy`, or `/p/terms-of-service` to the homepage with the correct hash.
- `HomepageClient` includes a hash-scroll retry effect that fires on mount: it polls for the target id until the DirectLandingRenderer mounts the section, then re-scrolls a few times to absorb post-mount layout shifts (section reorder, image loads).
- `scroll-margin-top: 88px` is applied to all major sections so the fixed nav never covers the anchor.
- Correct hrefs to use: `/`, `/#founder`, `/#how`, `/#pricing`, `/#apply`, `/p/privacy-policy`, `/p/terms-of-service`, `/p/contact`.

## Required Pages Architecture

- Required public pages are `privacy-policy`, `terms-of-service`, and `contact`.
- Public pages render `site_pages.published_content` when a row exists and is published.
- Fallback required-page defaults are only used when a required row is missing or Supabase is unavailable.
- Admin `/api/admin/pages` safely ensures required rows: insert missing rows, replace only empty/placeholder content, and snapshot old published content first.
- Existing meaningful page content must never be overwritten by defaults without an explicit owner action.
- Admin draft content and public published content must be kept aligned through Pages save/publish/restore validation.

## Validation Checklist

- Login to live admin before claiming delivery-ready.
- Builder opens with the published live version and an amber banner if a draft exists.
- Continue draft / Discard draft / Save / Publish each behave per the Admin Builder Draft Behavior rules above.
- Builder edit -> save draft -> publish -> live -> restore original.
- Settings save after builder publish must preserve builder content.
- Builder publish after settings save must preserve settings or show a stale-content conflict.
- Page edit/publish/live must work for Privacy Policy, Terms of Service, and Contact.
- Admin page content must match what the live `/p/...` route renders after publish.
- Advanced JSON publish must not overwrite newer published content.
- Custom Code save must preserve all non-code homepage fields.
- Redeploy must not reset Supabase-managed content to code defaults.
- Hard refresh `/#founder`, `/#how`, `/#pricing`, `/#apply` must scroll to the target section after hydration.
- From `/p/contact`, `/p/privacy-policy`, `/p/terms-of-service`, all `/#…` links navigate home AND scroll.
- Public social-link validation: configure one real Instagram URL and confirm only that link appears on `/`, `/p/privacy-policy`, `/p/terms-of-service`, and `/p/contact`; fake default Facebook/YouTube/X/LinkedIn links must not appear.
- Admin A-Z validation should include hydrated route checks for `/admin`, `/admin/builder`, `/admin/pages`, `/admin/leads`, `/admin/media`, `/admin/settings`, `/admin/advanced/json`, and `/admin/advanced/code`; every route must load signed-in, avoid horizontal overflow, and preserve the source-of-truth boundaries above.
- Run `npm run lint`, `npx tsc --noEmit`, `npm run build`, and `npm audit --omit=dev`.
- Verify `/api/health` matches the final pushed SHA after Vercel deployment.

## Critical Rules

- Never reintroduce public homepage iframes.
- Never overwrite production content with defaults/presets automatically.
- Never delete production leads, media, pages, or Supabase tables.
- Never commit admin credentials, service-role keys, or test markers.
- Never touch Shaditz or Maschinenbauer during Coachflow Acquisition work.
- Keep the landing visual preserved unless the owner explicitly requests a redesign.

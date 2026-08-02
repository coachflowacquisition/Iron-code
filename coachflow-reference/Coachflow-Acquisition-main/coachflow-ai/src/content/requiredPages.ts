import type { HomepageContent } from "@/content/homepage";
import type { CmsPageContent, PageSection } from "@/components/admin/pages/types";

export const REQUIRED_PAGE_SLUGS = ["privacy-policy", "terms-of-service", "contact"] as const;
export type RequiredPageSlug = (typeof REQUIRED_PAGE_SLUGS)[number];

type RequiredPageDefinition = {
  slug: RequiredPageSlug;
  title: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  showInHeaderNav: boolean;
  showInFooterNav: boolean;
  status: "published";
  content: CmsPageContent;
};

const LAST_UPDATED = "May 2026";

export function isRequiredPageSlug(slug: string): slug is RequiredPageSlug {
  return (REQUIRED_PAGE_SLUGS as readonly string[]).includes(slug);
}

function rich(id: string, title: string, content: string): PageSection {
  return {
    id,
    type: "rich_text",
    enabled: true,
    settings: { title, content },
  };
}

function contactEmail(content?: Partial<HomepageContent> | null): string | null {
  const candidate =
    (content?.application as any)?.contactEmail ||
    (content?.site as any)?.contactEmail ||
    (content?.footer as any)?.contactEmail ||
    "";
  const trimmed = String(candidate || "").trim();
  return trimmed.length ? trimmed : null;
}

function whatsappLink(content?: Partial<HomepageContent> | null): string | null {
  const cfg = (content as any)?.whatsapp;
  if (!cfg || cfg.enabled === false) return null;
  const digits = String(cfg.phone || "").replace(/[^0-9]/g, "");
  if (!digits.length) return null;
  const message = String(cfg.message || "").trim();
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

export function getRequiredPageDefinition(
  slug: RequiredPageSlug,
  globalContent?: Partial<HomepageContent> | null,
): RequiredPageDefinition {
  const email = contactEmail(globalContent);
  const wa = whatsappLink(globalContent);

  if (slug === "privacy-policy") {
    return {
      slug,
      title: "Privacy Policy",
      navLabel: "Privacy Policy",
      metaTitle: "Privacy Policy | Coachflow Acquisition",
      metaDescription:
        "How Coachflow Acquisition handles application, website, and communication data.",
      showInHeaderNav: false,
      showInFooterNav: true,
      status: "published",
      content: {
        sections: [
          rich(
            "privacy-introduction",
            "Introduction",
            `<p>Last updated: ${LAST_UPDATED}</p><p>Coachflow Acquisition respects the privacy of coaches and business owners who visit our website, submit an application, or communicate with our team. This policy explains what we collect, why we collect it, and how you can contact us about your information.</p>`,
          ),
          rich(
            "privacy-information",
            "Information We Collect",
            "<p>We collect information you choose to submit, including your name, email address, phone number if provided, business context, revenue range, selected service tier, and any message you add to the application form.</p><p>We may also receive information you share during follow-up conversations by email, WhatsApp, or video call.</p>",
          ),
          rich(
            "privacy-use",
            "How We Use Information",
            "<ul><li>To review applications and decide whether there is a strong fit.</li><li>To follow up about your application, questions, or scheduled conversation.</li><li>To improve our website, positioning, offer, and client experience.</li><li>To protect the site from spam, abuse, or unauthorized access.</li></ul>",
          ),
          rich(
            "privacy-application",
            "Application Form Data",
            "<p>The application form exists so we can understand your coaching business before a conversation. Submitting the form does not create a client relationship, but it allows us to assess fit and respond with relevant next steps.</p>",
          ),
          rich(
            "privacy-cookies",
            "Cookies and Analytics",
            "<p>Our website may use cookies, hosting logs, and analytics tools to understand aggregate usage and keep the site reliable. You can control cookies through your browser settings, although some features may work differently when cookies are disabled.</p>",
          ),
          rich(
            "privacy-third-parties",
            "Third-Party Services",
            "<p>We use trusted third-party services for hosting, database storage, email delivery, analytics, and communication. These providers process information on our behalf and maintain their own privacy and security commitments.</p>",
          ),
          rich(
            "privacy-retention",
            "Data Retention",
            "<p>We keep application and communication data only as long as it is useful for reviewing fit, providing service, complying with obligations, resolving disputes, and improving operations.</p>",
          ),
          rich(
            "privacy-choices",
            "Your Choices",
            "<p>You may request access, correction, or deletion of information you submitted. We will respond within a reasonable timeframe and in line with applicable requirements.</p>",
          ),
          rich(
            "privacy-contact",
            "Contact",
            `<p>Questions about privacy? ${
              email
                ? `Email <a href="mailto:${email}">${email}</a>.`
                : "Use the contact page to reach our team."
            }</p><p class="cf-legal-note">Final legal review is recommended before relying on this policy for a specific jurisdiction.</p>`,
          ),
        ],
      },
    };
  }

  if (slug === "terms-of-service") {
    return {
      slug,
      title: "Terms of Service",
      navLabel: "Terms of Service",
      metaTitle: "Terms of Service | Coachflow Acquisition",
      metaDescription:
        "Terms for using the Coachflow Acquisition website and applying for service.",
      showInHeaderNav: false,
      showInFooterNav: true,
      status: "published",
      content: {
        sections: [
          rich(
            "terms-introduction",
            "Introduction",
            `<p>Last updated: ${LAST_UPDATED}</p><p>These Terms govern your use of the Coachflow Acquisition website and your decision to submit an application or communicate with our team. By using the site, you agree to these Terms.</p>`,
          ),
          rich(
            "terms-service",
            "Service Overview",
            "<p>Coachflow Acquisition provides client acquisition advisory, systems, and execution support for selected coaching businesses. Engagements are accepted at our discretion after an application and fit conversation.</p>",
          ),
          rich(
            "terms-application",
            "Application and Consultation",
            "<ul><li>Submitting an application does not guarantee acceptance or a specific outcome.</li><li>We may decline applications that are not a fit for our model, standards, or capacity.</li><li>Pricing, deliverables, and timelines are confirmed in a separate written agreement before paid work begins.</li></ul>",
          ),
          rich(
            "terms-responsibilities",
            "Client Responsibilities",
            "<p>You are responsible for providing accurate information, responding in a timely way, protecting your own account access, and using any materials or recommendations lawfully and ethically inside your business.</p>",
          ),
          rich(
            "terms-results",
            "No Guarantee Disclaimer",
            "<p>We do not guarantee specific revenue, lead volume, booked calls, or business outcomes. Results depend on your offer, market, capacity, follow-through, sales process, and other factors outside our control.</p>",
          ),
          rich(
            "terms-payments",
            "Payments and Refunds",
            "<p>Payment terms, scope, cancellation rights, and refund eligibility are defined in the agreement signed at the start of a paid engagement. Nothing on this website creates a refund obligation by itself.</p>",
          ),
          rich(
            "terms-ip",
            "Intellectual Property",
            "<p>Website content, frameworks, playbooks, templates, and materials are owned by Coachflow Acquisition or its licensors. You may use them only as authorized in writing as part of an engagement.</p>",
          ),
          rich(
            "terms-liability",
            "Limitation of Liability",
            "<p>To the extent allowed by law, Coachflow Acquisition and its providers are not liable for indirect, incidental, special, or consequential damages from use of this website or services.</p>",
          ),
          rich(
            "terms-contact",
            "Contact",
            `<p>Questions about these Terms? ${
              email
                ? `Email <a href="mailto:${email}">${email}</a>.`
                : "Use the contact page to reach our team."
            }</p><p class="cf-legal-note">Final legal review is recommended before relying on these Terms for a specific jurisdiction.</p>`,
          ),
        ],
      },
    };
  }

  return {
    slug: "contact",
    title: "Contact",
    navLabel: "Contact",
    metaTitle: "Contact | Coachflow Acquisition",
    metaDescription:
      "Contact Coachflow Acquisition or apply for a client acquisition conversation.",
    showInHeaderNav: false,
    showInFooterNav: true,
    status: "published",
    content: {
      sections: [
        rich(
          "contact-introduction",
          "Talk To The Team",
          "<p>Every serious inquiry is reviewed directly. If you are exploring a possible engagement, start with the application so we can understand your business before the conversation.</p>",
        ),
        rich(
          "contact-application",
          "Apply For An Engagement",
          '<p>The fastest path is the application form. It takes less than two minutes and gives us enough context to recommend the right next step.</p><p><a class="cf-cta-link" href="/#apply">Open the application &rarr;</a></p>',
        ),
        rich(
          "contact-whatsapp",
          "WhatsApp",
          wa
            ? `<p>Prefer a direct chat? <a href="${wa}" target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>. You will reach the same team reviewing applications.</p>`
            : "<p>WhatsApp contact is available from the floating chat button when enabled.</p>",
        ),
        rich(
          "contact-email",
          "Email and Response Time",
          email
            ? `<p>For partnership requests, press, or general questions, email <a href="mailto:${email}">${email}</a>. Expect a thoughtful reply within two business days.</p>`
            : "<p>For general questions, use the application form or WhatsApp widget and the team will route your message appropriately.</p>",
        ),
        rich(
          "contact-links",
          "Helpful Links",
          '<ul><li><a href="/#founder">Our story</a></li><li><a href="/#how">How it works</a></li><li><a href="/#pricing">Pricing</a></li><li><a href="/p/privacy-policy">Privacy Policy</a></li><li><a href="/p/terms-of-service">Terms of Service</a></li></ul>',
        ),
      ],
    },
  };
}

export function pageSections(value: unknown): PageSection[] {
  const obj = value && typeof value === "object" ? (value as any) : null;
  const sections = Array.isArray(obj?.sections)
    ? obj.sections
    : Array.isArray(obj?.page?.sections)
      ? obj.page.sections
      : [];
  return sections.filter((section: any) => section && section.type === "rich_text");
}

export function isPlaceholderPageContent(value: unknown): boolean {
  const sections = pageSections(value);
  if (!sections.length) return true;
  const serialized = JSON.stringify(sections).toLowerCase();
  if (serialized.includes("update this content")) return true;
  return sections.every((section) => {
    const settings = (section.settings as any) || {};
    return !String(settings.title || "").trim() && !String(settings.content || "").trim();
  });
}

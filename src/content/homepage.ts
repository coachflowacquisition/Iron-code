import { createDefaultTypographyScale, type TypographyScale } from "@/utils/typographyScale";

export type HomepageContent = {
  branding?: {
    enabled?: boolean;
    colors: {
      primary: string;
      secondary: string;
      accent: string;
      background: string;
      text: string;
      surface: string;
      border: string;
      navy?: string;
      navy2?: string;
      navy3?: string;
      navy4?: string;
      white?: string;
      muted?: string;
      off?: string;
      gold?: string;
      gold2?: string;
      gold3?: string;
      borderGold?: string;
      border2?: string;
    };
    typography?: {
      headingFont?: string;
      bodyFont?: string;
      scale?: TypographyScale;
    };
  };
  site: {
    favicon: { type: "ico" | "image"; url: string; path?: string };
    designPreset?: "landing_html_v1" | "classic";
    theme?: {
      enabled?: boolean;
      colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        text: string;
        surface: string;
        border: string;
        navy?: string;
        navy2?: string;
        navy3?: string;
        navy4?: string;
        white?: string;
        muted?: string;
        off?: string;
        gold?: string;
        gold2?: string;
        gold3?: string;
        borderGold?: string;
        border2?: string;
      };
      typography?: {
        headingFont?: string;
        bodyFont?: string;
        scale?: TypographyScale;
      };
    };
    customCss?: string;
    customJs?: string;
  };
  socialLinks?: {
    label: string;
    href: string;
    icon?: { type: "material" | "image"; name?: string; url?: string; path?: string };
  }[];
  socialLinksV2?: {
    id: string;
    platform: string;
    url: string;
    enabled: boolean;
    icon?: { type: "library" | "upload"; value: string } | null;
  }[];
  whatsapp?: {
    enabled: boolean;
    phone: string;
    message: string;
    avatar?: { url: string; path?: string };
    tooltip: string;
    modalTitle: string;
    modalSubtitle: string;
    buttonText: string;
    headerColorHex?: string;
    position?: "left" | "right";
    delayMs?: number;
    autoOpen?: boolean;
  };
  rebuilt?: {
    hero?: {
      tag: string;
      headlineLine1: string;
      headlineLine2Prefix: string;
      headlineHighlight: string;
      subcopyBeforeStrong: string;
      subcopyStrong: string;
      subcopyAfterStrong: string;
      note: string;
    };
    trustStrip?: {
      items: string[];
    };
    founder?: {
      label: string;
      avatarText: string;
      image?: { url: string; path?: string; alt?: string };
      name: string;
      title: string;
      quote: string;
      paragraphs: string[];
    };
    promise?: {
      tag: string;
      heading: string;
      subcopy: string;
      cards: { title: string; body: string }[];
    };
    how?: {
      tag: string;
      heading: string;
      subcopy: string;
      steps: { title: string; body: string }[];
    };
    honest?: {
      tag: string;
      quote: string;
      paragraphs: string[];
      pledgeTitle: string;
      pledgeItems: string[];
    };
  };
  page?: {
    sections: {
      id: string;
      type:
        | "hero"
        | "trust_strip"
        | "founder"
        | "promise"
        | "how"
        | "honest"
        | "trust"
        | "features"
        | "workflow"
        | "pricing"
        | "audit_bridge"
        | "application"
        | "footer"
        | "custom"
        | "testimonials"
        | "custom_html"
        | "rich_text";
      enabled: boolean;
      settings?: Record<string, unknown>;
      blocks?: {
        id: string;
        type: string;
        content: Record<string, unknown>;
      }[];
    }[];
  };
  customSections?: {
    id: string;
    enabled: boolean;
    html: string;
    css?: string;
    js?: string;
  }[];
  header: {
    brandText: string;
    brandIcon: { type: "material" | "image"; name?: string; url?: string; path?: string };
    showBrandIcon?: boolean;
    nav: { label: string; href: string }[];
    primaryCta: { text: string; href: string };
  };
  hero: {
    badge: { icon: string; text: string };
    heading: { prefix: string; highlight: string };
    subcopy: string;
    note?: string;
    trust?: { text: string; pills: string[] };
    proof?: {
      title: string;
      eyebrow: string;
      avatars?: { url: string; alt?: string }[];
    };
    metrics?: {
      title: string;
      value: string;
      change?: string;
      icon?: string;
      tone?: "gold" | "blue" | "green";
    }[];
    revenueVisual?: {
      value: string;
      label: string;
    };
    primaryCta: { text: string; href: string; icon: string };
    secondaryCta: { text: string; href: string };
    backgroundImage?: { url: string; path?: string };
    mobileBackgroundImage?: { url: string; path?: string };
  };
  trust: {
    eyebrow: string;
    icons: { type: "material" | "image"; name?: string; url?: string; path?: string }[];
  };
  features: {
    id: string;
    heading: string;
    subcopy: string;
    cards: {
      icon?: string;
      iconRef?: { type: "library" | "upload"; value: string };
      title: string;
      copy: string;
    }[];
    backgroundImage?: { url: string; path?: string };
    mobileBackgroundImage?: { url: string; path?: string };
  };
  workflow: {
    id: string;
    heading: string;
    subcopy: string;
    expandIcon: string;
    steps: { title: string; copy: string; open?: boolean }[];
    backgroundImage?: { url: string; path?: string };
    mobileBackgroundImage?: { url: string; path?: string };
  };
  pricing: {
    id: string;
    tag?: string;
    heading: string;
    subcopy: string;
    note?: string;
    bulletIcon: string;
    tiers: {
      badge?: string;
      name: string;
      tagline: string;
      price: string;
      priceWas?: string;
      priceSuffix?: string;
      highlight?: { badge: string; accentHex: string };
      outcome?: string;
      bullets: string[];
      ctaText: string;
      ctaHref: string;
    }[];
    backgroundImage?: { url: string; path?: string };
    mobileBackgroundImage?: { url: string; path?: string };
  };
  application: {
    id: string;
    headingTag?: string;
    heading: string;
    subcopy: string;
    formTitle?: string;
    formSubtitle?: string;
    promiseItems?: { title: string; body: string }[];
    fields: {
      firstNameLabel: string;
      lastNameLabel: string;
      emailLabel: string;
      firstNamePlaceholder?: string;
      lastNamePlaceholder?: string;
      emailPlaceholder?: string;
      revenueLabel: string;
      revenuePlaceholder?: string;
      bottleneckLabel: string;
      bottleneckPlaceholder: string;
      revenueOptions: { value: string; label: string }[];
    };
    submitText: string;
    successTitle: string;
    successBody: string;
    submitAnotherText: string;
    footnote?: string;
    backgroundImage?: { url: string; path?: string };
    mobileBackgroundImage?: { url: string; path?: string };
  };
  footer: {
    brandText: string;
    brandIcon: { type: "material" | "image"; name?: string; url?: string; path?: string };
    showBrandIcon?: boolean;
    links: { label: string; href: string }[];
    copyright: string;
  };
};

// ============================================================
// CLIENT HTML COLOR SOURCE OF TRUTH (do NOT change these defaults)
// These match the original client HTML exactly:
//   --black: #0A0A0A  --white: #F5F2ED  --gold: #C9A84C
//   --gold-light: #E8D5A3  --gold-dim: #8A6F32
//   --charcoal: #1A1A1A  --mid: #2E2E2E  --muted: #6B6B6B
//   --border: rgba(201,168,76,0.2)  --border-subtle: rgba(255,255,255,0.06)
// ============================================================
export const CLIENT_HTML_PALETTE = {
  black: "#0A0A0A",
  white: "#F5F2ED",
  gold: "#C9A84C",
  goldLight: "#E8D5A3",
  goldDim: "#8A6F32",
  charcoal: "#1A1A1A",
  mid: "#2E2E2E",
  muted: "#6B6B6B",
  border: "rgba(201,168,76,0.2)",
  borderSubtle: "rgba(255,255,255,0.06)",
  // Mapped to branding/theme color keys
  primary: "#C9A84C",
  secondary: "#2E2E2E",
  accent: "#E8D5A3",
  background: "#0A0A0A",
  text: "#F5F2ED",
  surface: "#1A1A1A",
} as const;

export const homepageDefaults: HomepageContent = {
  branding: {
    enabled: false,
    colors: {
      primary: CLIENT_HTML_PALETTE.primary,
      secondary: CLIENT_HTML_PALETTE.secondary,
      accent: CLIENT_HTML_PALETTE.accent,
      background: CLIENT_HTML_PALETTE.background,
      text: CLIENT_HTML_PALETTE.text,
      surface: CLIENT_HTML_PALETTE.surface,
      border: CLIENT_HTML_PALETTE.border,
      navy: CLIENT_HTML_PALETTE.background,
      navy2: CLIENT_HTML_PALETTE.secondary,
      navy3: CLIENT_HTML_PALETTE.surface,
      navy4: "#1A1A1A",
      white: CLIENT_HTML_PALETTE.white,
      muted: CLIENT_HTML_PALETTE.muted,
      off: "#F5F2ED",
      gold: CLIENT_HTML_PALETTE.gold,
      gold2: CLIENT_HTML_PALETTE.goldLight,
      gold3: CLIENT_HTML_PALETTE.goldDim,
      borderGold: CLIENT_HTML_PALETTE.border,
      border2: CLIENT_HTML_PALETTE.borderSubtle,
    },
    typography: {
      headingFont: "var(--font-heading)",
      bodyFont: "var(--font-body)",
      scale: createDefaultTypographyScale(),
    },
  },
  site: {
    favicon: {
      type: "image",
      url: "https://ekwydksbprxebgmhbmtj.supabase.co/storage/v1/object/public/assets/coch%20flow%20favicon.png",
    },
    designPreset: "landing_html_v1",
    theme: {
      enabled: false,
      colors: {
        // Client HTML palette -- source of truth
        primary: CLIENT_HTML_PALETTE.primary,
        secondary: CLIENT_HTML_PALETTE.secondary,
        accent: CLIENT_HTML_PALETTE.accent,
        background: CLIENT_HTML_PALETTE.background,
        text: CLIENT_HTML_PALETTE.text,
        surface: CLIENT_HTML_PALETTE.surface,
        border: CLIENT_HTML_PALETTE.border,
        // Extended direct-landing tokens
        white: CLIENT_HTML_PALETTE.white,
        muted: CLIENT_HTML_PALETTE.muted,
        gold: CLIENT_HTML_PALETTE.gold,
        gold2: CLIENT_HTML_PALETTE.goldLight,
        gold3: CLIENT_HTML_PALETTE.goldDim,
        borderGold: CLIENT_HTML_PALETTE.border,
        border2: CLIENT_HTML_PALETTE.borderSubtle,
      },
      typography: {
        headingFont: "var(--font-heading)",
        bodyFont: "var(--font-body)",
        scale: createDefaultTypographyScale(),
      },
    },
    customCss: "",
    customJs: "",
  },
  socialLinks: [],
  socialLinksV2: [],
  whatsapp: {
    enabled: true,
    phone: "+923076336317",
    message: "Hi, I want to learn more about your program",
    tooltip: "Chat with us!",
    modalTitle: "Iron Code",
    modalSubtitle: "Usually replies instantly",
    buttonText: "Start Chat",
    headerColorHex: "#C9A84C",
    position: "right",
    delayMs: 1200,
    autoOpen: false,
  },
  rebuilt: {
    hero: {
      tag: "By application only — 12 men per cohort",
      headlineLine1: "Forged, not",
      headlineLine2Prefix: "",
      headlineHighlight: "found.",
      subcopyBeforeStrong: "A 16-week transformation system for men who have built a career but lost the standard. ",
      subcopyStrong: "Rebuild the body, the mind, and the way you lead ",
      subcopyAfterStrong: "— under measurement, structure, and accountability that does not negotiate.",
      note: "Applications reviewed personally. No automated responses.",
    },
    trustStrip: {
      items: [
        "Standards over moods",
        "Evidence over identity",
        "Strength as duty",
        "Silence over noise",
        "Formation over isolation",
      ],
    },
    founder: {
      label: "Your Coach",
      avatarText: "HM",
      name: "Hamza Mukhtar",
      title: "Founder, Iron Code · Head Coach",
      quote: `"Fifteen years coaching executives, operators and former athletes."`,
      paragraphs: [
        "Ex-infantry officer, strength coach, and the man who rebuilt his own standard at 34 after trading his health for a business that nearly took both.",
        "Iron Code exists because most programs sell intensity and almost none install structure. Hamza runs one cohort at a time, personally, and takes no client he does not believe will finish.",
      ],
    },
    promise: {
      tag: "The reality",
      heading: "Comfortable and quietly unfinished",
      subcopy: "Most men do not collapse. They drift. The income holds, the calendar fills, and the standard slips one small concession at a time — until the man in the mirror is a compromise nobody explicitly agreed to.",
      cards: [
        {
          title: "Energy that ends at 3pm",
          body: "Training is inconsistent, sleep is negotiable, and recovery is an accident rather than a protocol.",
        },
        {
          title: "Decisions made from fatigue",
          body: "Reactive days, blurred priorities, and a nervous system that never fully switches off.",
        },
        {
          title: "Leadership without a spine",
          body: "Standards you enforce for others but quietly exempt yourself from at home and at work.",
        },
        {
          title: "No men to answer to",
          body: "Friendships built on convenience. Nobody close enough — or honest enough — to hold the line with you.",
        },
      ],
    },
    how: {
      tag: "The framework",
      heading: "Sixteen weeks. Four phases.",
      subcopy: "Every phase has entry criteria and exit criteria. You do not advance because time passed. You advance because the work was verified.",
      steps: [
        {
          title: "Phase 01 · Audit",
          body: "Full diagnostic: bloodwork review, strength and conditioning baseline, sleep and stress data, calendar audit, and an honest inventory of where your standard has slipped.",
        },
        {
          title: "Phase 02 · Discipline",
          body: "Non-negotiables are installed. Training, nutrition, sleep and morning execution become architecture instead of willpower. Weekly scorecards begin.",
        },
        {
          title: "Phase 03 · Pressure",
          body: "Load increases deliberately — physically and professionally. You practise holding composure and decision quality while the demands rise.",
        },
        {
          title: "Phase 04 · Command",
          body: "The standard is handed back to you. You lead a pod, run your own review cadence, and leave with a twelve-month operating plan you can execute unsupervised.",
        },
      ],
    },
    honest: {
      tag: "Questions",
      quote: `"There is a completion standard instead. Follow the protocol and log the work for sixteen weeks; if your measured markers have not moved, you get the next cycle without charge."`,
      paragraphs: [
        "The next sixteen weeks will pass regardless. The only question is whether you can prove what you did with them.",
        "Twelve places per cohort and one coach. Filtering protects the standard of the room, which is the part members value most a year later.",
      ],
      pledgeTitle: "The Iron Code Standard",
      pledgeItems: [
        "Weekly 1:1 coaching, 50 minutes",
        "Individual training programming",
        "Nutrition & recovery protocol",
        "Weekly pod accountability call",
        "Leadership curriculum (12 modules)",
      ],
    },
  },
  page: {
    sections: [
      { id: "hero", type: "hero", enabled: true },
      { id: "trust-strip", type: "trust_strip", enabled: true },
      { id: "founder", type: "founder", enabled: true },
      { id: "promise", type: "promise", enabled: true },
      { id: "how", type: "how", enabled: true },
      { id: "honest", type: "honest", enabled: true },
      { id: "pricing", type: "pricing", enabled: true },
      { id: "application", type: "application", enabled: true },
      { id: "footer", type: "footer", enabled: true },
    ],
  },
  customSections: [],
  header: {
    brandText: "Iron Code",
    brandIcon: {
      type: "image",
      url: "https://ekwydksbprxebgmhbmtj.supabase.co/storage/v1/object/public/assets/header%20icon.png",
    },
    showBrandIcon: false,
    nav: [
      { label: "The Code", href: "#code" },
      { label: "Framework", href: "#framework" },
      { label: "Pricing", href: "#pricing" },
    ],
    primaryCta: { text: "Apply Now", href: "#apply" },
  },
  hero: {
    badge: { icon: "auto_awesome", text: "16-Week Transformation Program" },
    heading: {
      prefix: "Forged, not ",
      highlight: "found.",
    },
    subcopy: "A 16-week transformation system for men who have built a career but lost the standard.",
    note: "Every application is personally reviewed by our team.",
    trust: {
      text: "Built exclusively for",
      pills: ["Men who lead", "Commitment", "Discipline"],
    },
    proof: {
      title: "Built for men who intend to lead",
      eyebrow: "A fit-first partnership process",
      avatars: [],
    },
    metrics: [
      { title: "Men forged", value: "412", icon: "users", tone: "gold" },
      { title: "Completion rate", value: "94%", icon: "target", tone: "blue" },
      { title: "Program lineage", value: "7 yrs", icon: "calendar", tone: "green" },
    ],
    revenueVisual: {
      value: "",
      label: "Progress visibility",
    },
    primaryCta: { text: "Apply for Iron Code", href: "#apply", icon: "arrow_forward" },
    secondaryCta: { text: "See the framework", href: "#framework" },
  },
  trust: {
    eyebrow: "A 16-week transformation program for men who lead.",
    icons: [
      { type: "material", name: "sports_martial_arts" },
      { type: "material", name: "fitness_center" },
      { type: "material", name: "self_improvement" },
      { type: "material", name: "mindfulness" },
      { type: "material", name: "psychology_alt" },
    ],
  },
  features: {
    id: "features",
    heading: "A man is built on all five.",
    subcopy:
      "Five pillars. Weekly check-ins, and one call you cannot hide from.",
    cards: [
      {
        icon: "fitness_center",
        title: "Physical & Mental",
        copy: "Strength, conditioning, body composition, sleep and recovery — measured every fortnight. Focus protocols, stress tolerance, and emotional regulation under real pressure.",
      },
      {
        icon: "track_changes",
        title: "Purpose & Leadership",
        copy: "A defined mission with quarterly objectives, so effort compounds instead of scattering. How you hold standards at work and at home.",
      },
      {
        icon: "groups",
        title: "Brotherhood",
        copy: "A pod of four men, weekly check-ins, and one call you cannot hide from.",
      },
    ],
  },
  workflow: {
    id: "workflow",
    heading: "Four steps to a place.",
    subcopy:
      "The process of joining the Iron Code program.",
    expandIcon: "expand_more",
    steps: [
      {
        title: "Application",
        copy: "Ten minutes of honest answers. We read every one — vague applications are declined.",
        open: true,
      },
      {
        title: "Assessment call",
        copy: "Forty-five minutes with your coach. Your baseline, your obstacles, and whether the fit is real.",
      },
      {
        title: "Decision",
        copy: "You receive a yes, a no, or a place on the next cohort within 48 hours. No pressure calls.",
      },
      {
        title: "Onboarding",
        copy: "Diagnostics, programming and pod assignment in the week before your cycle starts.",
      },
    ],
  },
  pricing: {
    id: "pricing",
    tag: "Investment",
    heading: "Two ways to enter.",
    subcopy:
      "Both tracks run the same sixteen-week framework. The difference is access. Payment plans across four months are available on request.",
    note: "Applications are reviewed for fit before onboarding begins. We say no when it's not the right match.",
    bulletIcon: "check_circle",
    tiers: [
      {
        name: "Forge",
        tagline:
          "The full framework with group coaching and pod accountability.",
        price: "$4,800",
        priceSuffix: "16-week cycle",
        bullets: [
          "16-week phased framework",
          "Individual training programming",
          "Nutrition & recovery protocol",
          "Weekly pod accountability call",
          "Leadership curriculum",
          "Fortnightly progress review",
        ],
        ctaText: "Apply for Forge",
        ctaHref: "#apply",
      },
      {
        badge: "Most Selected",
        name: "Command",
        tagline:
          "Everything in Forge, delivered one-to-one with direct access.",
        price: "$9,600",
        priceSuffix: "16-week cycle",
        highlight: { badge: "Most Selected", accentHex: "#C9A84C" },
        bullets: [
          "Everything in Forge",
          "Weekly 1:1 coaching, 50 minutes",
          "Direct messaging, same-day replies",
          "Quarterly strategy and mission planning",
          "Two in-person intensive days",
          "Twelve months of alumni council access",
        ],
        ctaText: "Apply for Command",
        ctaHref: "#apply",
      },
    ],
  },
  application: {
    id: "lead-form",
    headingTag: "Apply for Iron Code",
    heading: "Start your\napplication",
    subcopy:
      "Tell us where you are and where you want to go. We review every application personally and only move forward when we're confident we can deliver results for you.",
    formTitle: "Your Application",
    formSubtitle: "Takes 2 minutes. No pressure, no pitch call unless it's a clear fit.",
    promiseItems: [
      {
        title: "Personal review",
        body: "Every application is reviewed personally. No automation.",
      },
      {
        title: "Honest fit assessment",
        body: "If we can't help you, we'll tell you directly — and explain why.",
      },
      {
        title: "Response within 48 hours",
        body: "No ghosting. A real reply.",
      },
    ],
    fields: {
      firstNameLabel: "First Name",
      lastNameLabel: "Last Name",
      emailLabel: "Email Address",
      firstNamePlaceholder: "John",
      lastNamePlaceholder: "Doe",
      emailPlaceholder: "you@email.com",
      revenueLabel: "Current Stage (Business/Career)",
      revenuePlaceholder: "Select your stage",
      bottleneckLabel: "What is your biggest obstacle to holding the standard right now?",
      bottleneckPlaceholder: "Be honest — the more specific you are, the better we can assess fit.",
      revenueOptions: [
        { value: "Building Phase", label: "Building Phase" },
        { value: "Established Professional", label: "Established Professional" },
        { value: "Business Owner/Founder", label: "Business Owner/Founder" },
        { value: "Executive/Leader", label: "Executive/Leader" },
      ],
    },
    submitText: "Submit Application →",
    successTitle: "Application Received",
    successBody:
      "Every application is reviewed personally. You'll hear back within 48 hours — check your inbox, including spam.",
    submitAnotherText: "Submit another",
    footnote: "No newsletter. No automated sales blast. Just a personal fit review.",
  },
  footer: {
    brandText: "Iron Code",
    brandIcon: {
      type: "image",
      url: "https://ekwydksbprxebgmhbmtj.supabase.co/storage/v1/object/public/assets/header%20icon.png",
    },
    showBrandIcon: false,
    links: [
      { label: "Privacy Policy", href: "/p/privacy-policy" },
      { label: "Terms of Service", href: "/p/terms-of-service" },
      { label: "Contact", href: "/p/contact" },
    ],
    copyright: "© 2026 Iron Code. All rights reserved.",
  },
};

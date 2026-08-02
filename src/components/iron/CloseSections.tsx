import * as Accordion from "@radix-ui/react-accordion";
import { Minus, Plus } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

const tiers = [
  {
    name: "Forge",
    price: "$4,800",
    cadence: "16-week cycle · one payment",
    intro: "The full framework with group coaching and pod accountability.",
    features: [
      "16-week phased framework",
      "Individual training programming",
      "Nutrition & recovery protocol",
      "Weekly pod accountability call",
      "Leadership curriculum (12 modules)",
      "Fortnightly progress review",
    ],
    cta: "Apply for Forge",
    featured: false,
  },
  {
    name: "Command",
    price: "$9,600",
    cadence: "16-week cycle · one payment",
    intro: "Everything in Forge, delivered one-to-one with direct access.",
    features: [
      "Everything in Forge",
      "Weekly 1:1 coaching, 50 minutes",
      "Direct messaging, same-day weekday replies",
      "Quarterly strategy and mission planning",
      "Bloodwork and biometrics review",
      "Two in-person intensive days",
      "Twelve months of alumni council access",
    ],
    cta: "Apply for Command",
    featured: true,
  },
];

export function Pricing({ cmsData }: { cmsData?: any }) {
  return (
    <section id="pricing" className="py-28 md:py-40">
      <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
        <div className="max-w-3xl">
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-crimson" />
              09 — Investment
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.95] font-extrabold uppercase">
              Two ways <span className="text-steel-gradient">to enter.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Both tracks run the same sixteen-week framework. The difference is access. Payment
              plans across four months are available on request.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px lg:grid-cols-2">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08} className="h-full">
              <article
                className={`relative flex h-full flex-col border p-9 transition-colors duration-500 md:p-12 ${
                  t.featured
                    ? "border-crimson/45 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--crimson)_10%,transparent),transparent)]"
                    : "border-border/50 bg-card/30 hover:bg-card"
                }`}
              >
                {t.featured && (
                  <span className="eyebrow absolute top-9 right-9 text-crimson md:top-12 md:right-12">
                    Most selected
                  </span>
                )}
                <h3 className="font-display text-3xl font-extrabold uppercase">{t.name}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  {t.intro}
                </p>
                <p className="mt-10 font-display text-[clamp(2.5rem,5vw,4rem)] leading-none font-extrabold">
                  {t.price}
                </p>
                <p className="mt-3 text-[0.7rem] tracking-[0.18em] text-muted-foreground uppercase">
                  {t.cadence}
                </p>

                <ul className="hairline mt-10 grow space-y-4 pt-8">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-steel">
                      <span className="mt-2 h-1 w-1 rotate-45 shrink-0 bg-crimson" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#apply"
                  className={`group relative mt-12 block overflow-hidden px-8 py-4 text-center text-[0.72rem] font-bold tracking-[0.22em] uppercase transition-colors duration-300 ${
                    t.featured
                      ? "bg-crimson text-primary-foreground"
                      : "border border-steel/25 text-foreground hover:border-crimson"
                  }`}
                >
                  <span className="absolute inset-0 translate-y-full bg-foreground transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                  <span className="relative transition-colors duration-300 group-hover:text-carbon">
                    {t.cta}
                  </span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export const faqs = [
  [
    "Who is Iron Code actually for?",
    "Men between roughly 30 and 55 who carry real responsibility — a business, a team, a family — and have let their physical and mental standard slide. You should be able to commit five to seven hours a week and be willing to be measured honestly.",
  ],
  [
    "How much time does it take each week?",
    "Four training sessions of 45–60 minutes, one coaching call, one pod call, and about twenty minutes of logging. Roughly six hours. The framework is built around a demanding calendar, not a free one.",
  ],
  [
    "I travel constantly. Does that break it?",
    "No. Travel protocols are part of the programming: hotel-gym variants, bodyweight blocks, intake rules for client dinners, and a jet-lag sleep sequence. Several members are on the road more than half the year.",
  ],
  [
    "What if I'm starting from zero?",
    "That is common and it is fine. Phase 01 exists to establish a truthful baseline. Programming starts where you are, not where a template assumes you should be.",
  ],
  [
    "Is there a guarantee?",
    "There is a completion standard instead. Follow the protocol and log the work for sixteen weeks; if your measured markers have not moved, you get the next cycle without charge. We do not refund men who did not do the work.",
  ],
  [
    "Why is it application only?",
    "Twelve places per cohort and one coach. Filtering protects the standard of the room, which is the part members value most a year later.",
  ],
];

export function FAQ({ cmsData }: { cmsData?: any }) {
  return (
    <section
      id="faq"
      className="border-y border-border/60 bg-[oklch(0.105_0.004_260)] py-28 md:py-40"
    >
      <div className="mx-auto grid max-w-[88rem] gap-16 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-crimson" />
              10 — Questions
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] font-extrabold uppercase">
              Straight <span className="text-steel-gradient">answers.</span>
            </h2>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <Accordion.Root type="single" collapsible className="w-full">
            {faqs.map(([q, a], i) => (
              <Accordion.Item key={q} value={`item-${i}`} className="hairline">
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 py-7 text-left transition-colors duration-300 hover:text-crimson">
                    <span className="font-display text-lg font-bold uppercase md:text-xl">{q}</span>
                    <span className="relative shrink-0 text-muted-foreground transition-colors group-hover:text-crimson">
                      <Plus className="h-5 w-5 group-data-[state=open]:hidden" aria-hidden="true" />
                      <Minus
                        className="hidden h-5 w-5 group-data-[state=open]:block"
                        aria-hidden="true"
                      />
                    </span>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=closed]:accordion-closed data-[state=open]:accordion-open">
                  <p className="max-w-2xl pb-8 leading-relaxed text-muted-foreground">{a}</p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  );
}

const steps = [
  [
    "Application",
    "Ten minutes of honest answers. We read every one — vague applications are declined.",
  ],
  [
    "Assessment call",
    "Forty-five minutes with Ryan. Your baseline, your obstacles, and whether the fit is real.",
  ],
  [
    "Decision",
    "You receive a yes, a no, or a place on the next cohort within 48 hours. No pressure calls.",
  ],
  [
    "Onboarding",
    "Diagnostics, programming and pod assignment in the week before your cycle starts.",
  ],
];

export function Process({ cmsData }: { cmsData?: any }) {
  return (
    <section id="process" className="py-28 md:py-40">
      <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
        <Reveal>
          <p className="eyebrow mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-crimson" />
            11 — How entry works
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="max-w-3xl font-display text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.95] font-extrabold uppercase">
            Four steps <span className="text-steel-gradient">to a place.</span>
          </h2>
        </Reveal>

        <Stagger className="mt-16 grid gap-px md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, body], i) => (
            <StaggerItem key={title} className="h-full">
              <div className="group h-full border border-border/50 bg-card/30 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-crimson/40 hover:bg-card">
                <span className="eyebrow text-crimson">Step 0{i + 1}</span>
                <h3 className="mt-6 font-display text-xl font-bold uppercase">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function FinalCTA({ cmsData }: { cmsData?: any }) {
  return (
    <section className="relative overflow-hidden border-t border-border/60 py-32 md:py-48">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_100%,color-mix(in_oklab,var(--crimson)_18%,transparent),transparent_70%)]" />
      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-10">
        <Reveal>
          <p className="eyebrow mb-8">Cohort 13 · opens in March · 12 places</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display text-[clamp(2.5rem,7.5vw,6rem)] leading-[0.9] font-extrabold uppercase">
            Decide once.
            <br />
            <span className="text-steel-gradient">Then hold it.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mx-auto mt-8 max-w-xl leading-relaxed text-muted-foreground">
            The next sixteen weeks will pass regardless. The only question is whether you can prove
            what you did with them.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <a
            href="#apply"
            className="group relative mt-12 inline-block overflow-hidden bg-crimson px-10 py-5 text-[0.72rem] font-bold tracking-[0.22em] text-primary-foreground uppercase shadow-[var(--shadow-ember)]"
          >
            <span className="absolute inset-0 translate-y-full bg-foreground transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
            <span className="relative transition-colors duration-300 group-hover:text-carbon">
              Start your application
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer({ cmsData }: { cmsData?: any }) {
  return (
    <footer className="border-t border-border/60 bg-carbon py-16">
      <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span className="block h-6 w-[2px] bg-crimson" />
              <span className="font-display text-sm font-extrabold tracking-[0.32em] uppercase">
                Iron Code
              </span>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              A sixteen-week transformation program for men who intend to lead — in their body,
              their work, and their home.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-12 sm:grid-cols-3" aria-label="Footer">
            {[
              [
                "Program",
                [
                  ["The Code", "#code"],
                  ["Framework", "#framework"],
                  ["Pillars", "#pillars"],
                  ["Inside", "#program"],
                ],
              ],
              [
                "Proof",
                [
                  ["Results", "#results"],
                  ["Testimonials", "#testimonials"],
                  ["Coach", "#coach"],
                ],
              ],
              [
                "Entry",
                [
                  ["Investment", "#pricing"],
                  ["Questions", "#faq"],
                  ["Apply", "#apply"],
                ],
              ],
            ].map(([title, items]) => (
              <div key={title as string}>
                <p className="eyebrow mb-5">{title as string}</p>
                <ul className="space-y-3">
                  {(items as string[][]).map(([label, href]) => (
                    <li key={href}>
                      <a
                        href={href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="hairline mt-16 flex flex-col justify-between gap-4 pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Iron Code. All rights reserved.</p>
          <p>Results shown are averages from logged member scorecards.</p>
        </div>
      </div>
    </footer>
  );
}

import { Reveal, Stagger, StaggerItem } from "./Reveal";
import coachImg from "@/assets/coach.png";
import resultImg from "@/assets/result-1.jpg";

const deliverables = [
  [
    "Weekly 1:1 coaching",
    "Fifty minutes, camera on, agenda set in advance. Progress reviewed against the scorecard — not against how you feel.",
  ],
  [
    "Individual training programming",
    "Written for your equipment, schedule and injury history. Adjusted every fortnight from your logged data.",
  ],
  [
    "Nutrition & recovery protocol",
    "Practical intake targets, travel rules, alcohol policy, and a sleep protocol built around your real calendar.",
  ],
  [
    "Pod accountability",
    "Four men, one weekly call, shared scorecards. Missed commitments are visible to the men beside you.",
  ],
  [
    "Leadership curriculum",
    "Twelve modules on standards, difficult conversations, decision quality and presence — delivered in short, applied sessions.",
  ],
  [
    "Direct line to your coach",
    "Messaging with same-day replies on weekdays for the decisions that cannot wait until Monday.",
  ],
];

export function Program({ cmsData }: { cmsData?: any }) {
  return (
    <section id="program" className="py-28 md:py-40">
      <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow mb-6 flex items-center gap-4">
                <span className="h-px w-10 bg-crimson" />
                05 — Inside the program
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.95] font-extrabold uppercase">
                What you <span className="text-steel-gradient">receive.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                Twelve men per cohort. One coach, one standard, and a structure that removes the
                excuse of not knowing what to do next.
              </p>
            </Reveal>
          </div>

          <Stagger className="grid gap-px sm:grid-cols-2 lg:col-span-8">
            {deliverables.map(([title, body]) => (
              <StaggerItem key={title} className="h-full">
                <article className="group h-full border border-border/50 bg-card/30 p-8 transition-all duration-500 hover:border-crimson/40 hover:bg-card">
                  <div className="mb-6 h-px w-8 bg-crimson transition-all duration-500 group-hover:w-16" />
                  <h3 className="font-display text-lg font-bold uppercase">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

const results = [
  {
    name: "Marcus D.",
    role: "Founder, logistics",
    before: "104 kg · 28% body fat",
    after: "88 kg · 15% body fat",
    quote:
      "Sixteen weeks in I stopped negotiating with myself at 5am. The business felt easier because I was harder.",
  },
  {
    name: "Elias R.",
    role: "Surgeon",
    before: "4.5h sleep · daily burnout",
    after: "7h sleep · 4 sessions/week",
    quote: "I rebuilt my week around recovery. My operating list is longer and my head is quieter.",
  },
  {
    name: "Tom V.",
    role: "Sales director",
    before: "No training routine",
    after: "140 kg deadlift · 12-week streak",
    quote: "The pod is the reason. Four men who notice immediately when you go quiet.",
  },
];

export function Results({ cmsData }: { cmsData?: any }) {
  return (
    <section
      id="results"
      className="border-y border-border/60 bg-[oklch(0.105_0.004_260)] py-28 md:py-40"
    >
      <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="eyebrow mb-6 flex items-center gap-4">
                <span className="h-px w-10 bg-crimson" />
                06 — Results
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="max-w-2xl font-display text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.95] font-extrabold uppercase">
                Measured, <span className="text-steel-gradient">not claimed.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Every figure below comes from logged scorecards across the last six cohorts. Averages,
              not highlights.
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-16 grid gap-px border-y border-border/50 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["-11.4 kg", "Average fat mass lost"],
            ["+38%", "Average strength increase"],
            ["+1h 20m", "Average nightly sleep gained"],
            ["94%", "Complete all 16 weeks"],
          ].map(([v, k]) => (
            <StaggerItem key={k}>
              <div className="border border-border/40 bg-card/20 p-8">
                <p className="font-display text-4xl font-extrabold text-foreground md:text-5xl">
                  {v}
                </p>
                <p className="mt-2 text-[0.7rem] tracking-[0.18em] text-muted-foreground uppercase">
                  {k}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <figure className="group relative overflow-hidden">
              <img
                src={resultImg}
                alt="Cohort member performing a heavy barbell lift in a dark training hall"
                loading="lazy"
                width={1024}
                height={1024}
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              <figcaption className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-carbon to-transparent p-8 text-sm text-steel">
                Week 14 · strength retest, Cohort 11
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-7">
            {results.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.06}>
                <article className="hairline py-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-bold uppercase">{r.name}</h3>
                    <p className="eyebrow">{r.role}</p>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
                    <span className="border border-border/60 px-3 py-1.5 text-muted-foreground">
                      {r.before}
                    </span>
                    <span className="text-crimson">→</span>
                    <span className="border border-crimson/40 bg-crimson/10 px-3 py-1.5 text-foreground">
                      {r.after}
                    </span>
                  </div>
                  <p className="mt-5 max-w-2xl leading-relaxed text-steel italic">“{r.quote}”</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote:
      "I came in wanting to lose weight. I left with a standard I hold in every room I walk into. The physical change was the smallest part of it.",
    name: "James H.",
    role: "Managing partner, 41",
    type: "Written",
  },
  {
    quote:
      "The weekly review is brutal in the best way. Nothing gets rounded up. You either did the work or you explain why you didn't — to four men who did.",
    name: "Nikolas P.",
    role: "Engineer, 36",
    type: "Video · 2:14",
  },
  {
    quote:
      "My wife noticed before I did. Calmer, more present, less reactive at home. That was worth the fee on its own.",
    name: "Daniel W.",
    role: "Founder, 44",
    type: "Video · 3:02",
  },
  {
    quote:
      "I've hired coaches before. This is the first one that treated me like a professional with a system rather than a client with a problem.",
    name: "Adrian S.",
    role: "Sales lead, 33",
    type: "Written",
  },
];

export function Testimonials({ cmsData }: { cmsData?: any }) {
  return (
    <section id="testimonials" className="py-28 md:py-40">
      <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
        <Reveal>
          <p className="eyebrow mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-crimson" />
            07 — In their words
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="max-w-3xl font-display text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.95] font-extrabold uppercase">
            The men who <span className="text-steel-gradient">did the work.</span>
          </h2>
        </Reveal>

        <Stagger className="mt-16 grid gap-px md:grid-cols-2">
          {testimonials.map((t) => (
            <StaggerItem key={t.name} className="h-full">
              <figure className="group flex h-full flex-col justify-between border border-border/50 bg-card/30 p-9 transition-all duration-500 hover:border-crimson/40 hover:bg-card md:p-12">
                <blockquote className="font-display text-xl leading-snug font-semibold text-foreground md:text-2xl">
                  “{t.quote}”
                </blockquote>
                <figcaption className="hairline mt-10 flex items-end justify-between pt-6">
                  <div>
                    <p className="font-semibold text-foreground">{t.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{t.role}</p>
                  </div>
                  <span className="eyebrow text-crimson">{t.type}</span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function Coach({ cmsData }: { cmsData?: any }) {
  return (
    <section
      id="coach"
      className="border-y border-border/60 bg-[oklch(0.105_0.004_260)] py-28 md:py-40"
    >
      <div className="mx-auto grid max-w-[88rem] items-center gap-16 px-6 lg:grid-cols-12 lg:px-10">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <div className="absolute -inset-3 border border-crimson/20" aria-hidden="true" />
            <img
              src={coachImg}
              alt="Hamza Mukhtar, founder and head coach of Iron Code"
              loading="lazy"
              width={1024}
              height={1280}
              className="relative w-full object-cover"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-crimson" />
              08 — Your coach
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] font-extrabold uppercase">
              Hamza Mukhtar
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 text-lg leading-relaxed text-steel">
              Fifteen years coaching executives, operators and former athletes. Ex-infantry officer,
              strength coach, and the man who rebuilt his own standard at 34 after trading his
              health for a business that nearly took both.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Iron Code exists because most programs sell intensity and almost none install
              structure. Ryan runs one cohort at a time, personally, and takes no client he does not
              believe will finish.
            </p>
          </Reveal>

          <Stagger className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-3">
            {[
              ["412", "Men coached"],
              ["15 yrs", "Coaching practice"],
              ["1", "Cohort at a time"],
            ].map(([v, k]) => (
              <StaggerItem key={k}>
                <p className="font-display text-3xl font-extrabold">{v}</p>
                <p className="mt-1 text-[0.7rem] tracking-[0.18em] text-muted-foreground uppercase">
                  {k}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

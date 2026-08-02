import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import steelTexture from "@/assets/steel-texture.jpg";
import brotherhood from "@/assets/brotherhood.jpg";

export function Reality({ cmsData }: { cmsData?: any }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="reality" className="relative overflow-hidden py-28 md:py-40">
      <motion.div style={{ y, opacity: 0.05 }} className="pointer-events-none absolute inset-0">
        <img
          src={steelTexture}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={1600}
          height={900}
          className="h-full w-full object-cover"
        />
      </motion.div>

      <div ref={ref} className="relative mx-auto max-w-[88rem] px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow mb-6 flex items-center gap-4">
                <span className="h-px w-10 bg-crimson" />
                01 — The reality
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.95] font-extrabold uppercase">
                Comfortable
                <br />
                <span className="text-steel-gradient">and quietly</span>
                <br />
                unfinished.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.12}>
              <p className="text-lg leading-relaxed text-steel md:text-xl">
                Most men do not collapse. They drift. The income holds, the calendar fills, and the
                standard slips one small concession at a time — until the man in the mirror is a
                compromise nobody explicitly agreed to.
              </p>
            </Reveal>

            <Stagger className="mt-14">
              {[
                [
                  "Energy that ends at 3pm",
                  "Training is inconsistent, sleep is negotiable, and recovery is an accident rather than a protocol.",
                ],
                [
                  "Decisions made from fatigue",
                  "Reactive days, blurred priorities, and a nervous system that never fully switches off.",
                ],
                [
                  "Leadership without a spine",
                  "Standards you enforce for others but quietly exempt yourself from at home and at work.",
                ],
                [
                  "No men to answer to",
                  "Friendships built on convenience. Nobody close enough — or honest enough — to hold the line with you.",
                ],
              ].map(([title, body], i) => (
                <StaggerItem key={title}>
                  <div className="group hairline flex gap-6 py-7 transition-colors duration-500 hover:bg-white/[0.02]">
                    <span className="font-display text-sm font-bold text-crimson tabular-nums">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                        {body}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}

const codeLines = [
  [
    "Standards over moods",
    "The plan is executed on the days it is least convenient. That is the entire point.",
  ],
  [
    "Evidence over identity",
    "You are what your last ninety days measure, not what you intend to become.",
  ],
  [
    "Strength as duty",
    "A capable body is not vanity. It is the minimum equipment for the responsibility you carry.",
  ],
  [
    "Silence over noise",
    "Announce nothing. Build the proof first and let the result speak on your behalf.",
  ],
  ["Formation over isolation", "Men rise in formation. Alone, the standard is always negotiable."],
];

export function TheCode({ cmsData }: { cmsData?: any }) {
  return (
    <section
      id="code"
      className="relative border-y border-border/60 bg-[oklch(0.105_0.004_260)] py-28 md:py-40"
    >
      <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
        <div className="max-w-3xl">
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-crimson" />
              02 — The Iron Code
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.95] font-extrabold uppercase">
              Five laws. <span className="text-steel-gradient">No exceptions.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
              The Code is not motivation. It is the operating standard every man in the program is
              measured against — weekly, in writing, without softening.
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-20 grid gap-px sm:grid-cols-2 lg:grid-cols-5">
          {codeLines.map(([title, body], i) => (
            <StaggerItem key={title} className="h-full">
              <article className="group relative h-full border border-border/50 bg-card/40 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-crimson/50 hover:bg-card">
                <span className="font-display text-5xl font-extrabold text-graphite transition-colors duration-500 group-hover:text-crimson">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-8 font-display text-xl font-bold uppercase">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

const phases = [
  {
    tag: "Phase 01 · Weeks 1–3",
    title: "Audit",
    body: "Full diagnostic: bloodwork review, strength and conditioning baseline, sleep and stress data, calendar audit, and an honest inventory of where your standard has slipped.",
    points: ["Physical & metabolic baseline", "Time and energy audit", "Personal code drafted"],
  },
  {
    tag: "Phase 02 · Weeks 4–7",
    title: "Discipline",
    body: "Non-negotiables are installed. Training, nutrition, sleep and morning execution become architecture instead of willpower. Weekly scorecards begin.",
    points: ["Four-day strength block", "Nutrition protocol", "Weekly scorecard review"],
  },
  {
    tag: "Phase 03 · Weeks 8–12",
    title: "Pressure",
    body: "Load increases deliberately — physically and professionally. You practise holding composure and decision quality while the demands rise.",
    points: ["Progressive overload", "Conflict & negotiation drills", "Capacity and cold work"],
  },
  {
    tag: "Phase 04 · Weeks 13–16",
    title: "Command",
    body: "The standard is handed back to you. You lead a pod, run your own review cadence, and leave with a twelve-month operating plan you can execute unsupervised.",
    points: ["Lead a peer pod", "12-month operating plan", "Alumni council entry"],
  },
];

export function Framework({ cmsData }: { cmsData?: any }) {
  return (
    <section id="framework" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow mb-6 flex items-center gap-4">
                <span className="h-px w-10 bg-crimson" />
                03 — The framework
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.95] font-extrabold uppercase">
                Sixteen weeks.
                <br />
                <span className="text-steel-gradient">Four phases.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Every phase has entry criteria and exit criteria. You do not advance because time
              passed. You advance because the work was verified.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-px md:grid-cols-2">
          {phases.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="h-full">
              <article className="group relative h-full overflow-hidden border border-border/40 bg-card/30 p-9 transition-colors duration-500 hover:bg-card md:p-12">
                <div className="absolute top-0 left-0 h-px w-0 bg-crimson transition-all duration-700 group-hover:w-full" />
                <p className="eyebrow">{p.tag}</p>
                <h3 className="mt-6 font-display text-[clamp(2rem,4vw,3.25rem)] leading-none font-extrabold uppercase">
                  {p.title}
                </h3>
                <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">{p.body}</p>
                <ul className="mt-8 space-y-3">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-3 text-sm text-steel">
                      <span className="h-1 w-1 rotate-45 bg-crimson" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const pillars = [
  [
    "Physical",
    "Strength, conditioning, body composition, sleep and recovery — measured every fortnight.",
  ],
  ["Mental", "Focus protocols, stress tolerance, and emotional regulation under real pressure."],
  [
    "Purpose",
    "A defined mission with quarterly objectives, so effort compounds instead of scattering.",
  ],
  [
    "Leadership",
    "How you hold standards at work and at home without becoming a tyrant or a doormat.",
  ],
  ["Brotherhood", "A pod of four men, weekly check-ins, and one call you cannot hide from."],
];

export function Pillars({ cmsData }: { cmsData?: any }) {
  return (
    <section
      id="pillars"
      className="relative overflow-hidden border-y border-border/60 py-28 md:py-40"
    >
      <div className="absolute inset-0">
        <img
          src={brotherhood}
          alt="Men of an Iron Code cohort standing together in a dim industrial training hall"
          loading="lazy"
          width={1600}
          height={900}
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-carbon via-carbon/85 to-carbon/40" />
      </div>

      <div className="relative mx-auto max-w-[88rem] px-6 lg:px-10">
        <Reveal>
          <p className="eyebrow mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-crimson" />
            04 — The five pillars
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="max-w-3xl font-display text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.95] font-extrabold uppercase">
            A man is built <span className="text-steel-gradient">on all five.</span>
          </h2>
        </Reveal>

        <div className="mt-16">
          {pillars.map(([title, body], i) => (
            <Reveal key={title} delay={i * 0.05}>
              <div className="group hairline grid items-baseline gap-4 py-8 transition-all duration-500 hover:pl-4 md:grid-cols-12">
                <span className="eyebrow md:col-span-1">0{i + 1}</span>
                <h3 className="font-display text-3xl font-extrabold uppercase transition-colors duration-500 group-hover:text-crimson md:col-span-4 md:text-4xl">
                  {title}
                </h3>
                <p className="leading-relaxed text-muted-foreground md:col-span-7">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { HeroScene } from "./HeroScene";

const line = {
  hidden: { opacity: 0, y: "115%" },
  show: { opacity: 1, y: "0%" },
};

export function Hero({ cmsData }: { cmsData?: any }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);

  // Use CMS data if available, otherwise fallback to Iron Code copy
  const headlineLine1 = cmsData?.rebuilt?.hero?.headlineLine1 || "Forged, not";
  const headlineLine2 =
    (cmsData?.rebuilt?.hero?.headlineLine2Prefix || "") +
    (cmsData?.rebuilt?.hero?.headlineHighlight || "found.");

  const subcopy =
    (cmsData?.rebuilt?.hero?.subcopyBeforeStrong ||
      "A 16-week transformation system for men who have built a career but lost the standard. ") +
    (cmsData?.rebuilt?.hero?.subcopyStrong || "Rebuild the body, the mind, and the way you lead ") +
    (cmsData?.rebuilt?.hero?.subcopyAfterStrong ||
      "— under measurement, structure, and accountability that does not negotiate.");

  const tag = cmsData?.rebuilt?.hero?.tag || "By application only — 12 men per cohort";

  const metrics = cmsData?.hero?.metrics || [
    { value: "412", title: "Men forged" },
    { value: "16", title: "Weeks per cycle" },
    { value: "94%", title: "Completion rate" },
    { value: "7 yrs", title: "Program lineage" },
  ];

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-carbon"
    >
      <motion.div className="absolute inset-0" style={{ scale: sceneScale, opacity }}>
        <HeroScene />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,transparent_20%,var(--carbon)_78%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-carbon to-transparent" />

      <motion.div
        style={{ y, opacity }}
        className="relative mx-auto w-full max-w-[88rem] px-6 pt-32 pb-24 lg:px-10"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="eyebrow mb-8 flex items-center gap-4"
        >
          <span className="h-px w-10 bg-crimson" />
          {tag}
        </motion.p>

        <h1 className="max-w-5xl font-display text-[clamp(2.75rem,8.5vw,7.5rem)] leading-[0.88] font-extrabold uppercase">
          {[headlineLine1, headlineLine2].map((t, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                className={i === 1 ? "block text-steel-gradient" : "block"}
                variants={line}
                initial="hidden"
                animate="show"
                transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                {t}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {subcopy}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#apply"
              className="group relative overflow-hidden bg-crimson px-8 py-4 text-[0.72rem] font-bold tracking-[0.22em] text-primary-foreground uppercase shadow-[var(--shadow-ember)]"
            >
              <span className="absolute inset-0 translate-y-full bg-foreground transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
              <span className="relative transition-colors duration-300 group-hover:text-carbon">
                Request your assessment
              </span>
            </a>
            <a
              href="#framework"
              className="border-b border-steel/30 pb-1 text-[0.72rem] font-bold tracking-[0.22em] text-steel uppercase transition-colors hover:border-crimson hover:text-foreground"
            >
              See the framework
            </a>
          </div>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="hairline mt-16 grid grid-cols-2 gap-8 pt-8 md:grid-cols-4"
        >
          {metrics.map((m: any, i: number) => (
            <div key={i}>
              <dt className="font-display text-3xl font-extrabold text-foreground md:text-4xl">
                {m.value}
              </dt>
              <dd className="mt-1 text-[0.7rem] tracking-[0.18em] text-muted-foreground uppercase">
                {m.title}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}

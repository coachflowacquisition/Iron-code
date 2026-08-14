import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Reveal } from "./Reveal";

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(6, "Enter a reachable phone number"),
  country: z.string().min(2, "Enter your country"),
  age: z.coerce
    .number()
    .int()
    .min(18, "Applicants must be 18 or older")
    .max(80, "Enter a valid age"),
  occupation: z.string().min(2, "Tell us what you do"),
  challenge: z.string().min(20, "Give us at least a sentence or two"),
  goal: z.string().min(20, "Give us at least a sentence or two"),
  why: z.string().min(20, "Give us at least a sentence or two"),
  commitment: z.literal(true, {
    errorMap: () => ({ message: "You must accept the commitment to apply" }),
  }),
});

type FormValues = z.infer<typeof schema>;

const fieldClass =
  "w-full border border-border/70 bg-card/40 px-4 py-3.5 text-sm text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground/70 focus:border-crimson focus:bg-card";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="eyebrow mb-3 block">{label}</span>
      {children}
      {error && <span className="mt-2 block text-xs text-crimson">{error}</span>}
    </label>
  );
}

export function ApplicationForm({ cmsData }: { cmsData?: any }) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), mode: "onBlur" });

  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (values: FormValues) => {
    try {
      setError(null);
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        throw new Error("Failed to submit application");
      }
      setSubmitted(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "An unexpected error occurred");
    }
  };

  return (
    <section id="apply" className="border-t border-border/60 py-28 md:py-40">
      <div className="mx-auto grid max-w-[88rem] gap-16 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-crimson" />
              12 — Application
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] font-extrabold uppercase">
              Make your <span className="text-steel-gradient">case.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Answer properly. Short, generic answers are declined — not as a tactic, but because
              they predict how the sixteen weeks would go.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="hairline mt-10 pt-8 text-sm text-muted-foreground">
              Your details are used only to assess your application. No lists, no resale, no
              automated sales sequences.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                role="status"
                className="border border-crimson/40 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--crimson)_10%,transparent),transparent)] p-10 md:p-14"
              >
                <p className="eyebrow text-crimson">Application received</p>
                <h3 className="mt-6 font-display text-3xl font-extrabold uppercase md:text-4xl">
                  Your file is with Ryan.
                </h3>
                <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">
                  Every application is read personally. You will receive a decision or an
                  assessment-call invitation within 48 hours. Check your inbox — and your spam
                  folder — for a message from Iron Code.
                </p>
              </motion.div>
            ) : (
              <form key="form" onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
                {error && (
                  <div className="rounded-md border border-crimson/50 bg-crimson/10 p-4 text-sm text-crimson">
                    {error}
                  </div>
                )}
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field label="Full name" error={errors.name?.message}>
                    <input
                      {...register("name")}
                      className={fieldClass}
                      placeholder="James Hartley"
                      autoComplete="name"
                    />
                  </Field>
                  <Field label="Email" error={errors.email?.message}>
                    <input
                      {...register("email")}
                      type="email"
                      className={fieldClass}
                      placeholder="james@company.com"
                      autoComplete="email"
                    />
                  </Field>
                  <Field label="Phone" error={errors.phone?.message}>
                    <input
                      {...register("phone")}
                      type="tel"
                      className={fieldClass}
                      placeholder="+44 7700 900123"
                      autoComplete="tel"
                    />
                  </Field>
                  <Field label="Country" error={errors.country?.message}>
                    <input
                      {...register("country")}
                      className={fieldClass}
                      placeholder="United Kingdom"
                      autoComplete="country-name"
                    />
                  </Field>
                  <Field label="Age" error={errors.age?.message}>
                    <input
                      {...register("age")}
                      type="number"
                      inputMode="numeric"
                      className={fieldClass}
                      placeholder="38"
                    />
                  </Field>
                  <Field label="Occupation" error={errors.occupation?.message}>
                    <input
                      {...register("occupation")}
                      className={fieldClass}
                      placeholder="Managing partner"
                      autoComplete="organization-title"
                    />
                  </Field>
                </div>

                <Field label="Your current challenge" error={errors.challenge?.message}>
                  <textarea
                    {...register("challenge")}
                    rows={4}
                    className={fieldClass}
                    placeholder="Where has your standard slipped, and how long has it been that way?"
                  />
                </Field>
                <Field label="Your biggest goal" error={errors.goal?.message}>
                  <textarea
                    {...register("goal")}
                    rows={4}
                    className={fieldClass}
                    placeholder="What does the man on the other side of sixteen weeks look like?"
                  />
                </Field>
                <Field label="Why Iron Code, and why now" error={errors.why?.message}>
                  <textarea
                    {...register("why")}
                    rows={4}
                    className={fieldClass}
                    placeholder="What has changed that makes this the moment?"
                  />
                </Field>

                <div>
                  <label className="group flex cursor-pointer items-start gap-4 border border-border/70 bg-card/30 p-5 transition-colors duration-300 hover:border-crimson/50">
                    <input
                      {...register("commitment")}
                      type="checkbox"
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--crimson)]"
                    />
                    <span className="text-sm leading-relaxed text-steel">
                      I commit to sixteen weeks of full participation: the training, the logging,
                      the weekly calls, and honest reporting — including on the weeks it is
                      inconvenient.
                    </span>
                  </label>
                  {errors.commitment && (
                    <span className="mt-2 block text-xs text-crimson">
                      {errors.commitment.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative w-full overflow-hidden bg-crimson px-8 py-5 text-[0.72rem] font-bold tracking-[0.22em] text-primary-foreground uppercase shadow-[var(--shadow-ember)] transition-opacity disabled:opacity-60"
                >
                  <span className="absolute inset-0 translate-y-full bg-foreground transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                  <span className="relative transition-colors duration-300 group-hover:text-carbon">
                    {isSubmitting ? "Submitting…" : "Submit application"}
                  </span>
                </button>
              </form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

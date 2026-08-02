import { useEffect, useState } from "react";

const links = [
  { label: "The Code", href: "#code" },
  { label: "Framework", href: "#framework" },
  { label: "Program", href: "#program" },
  { label: "Results", href: "#results" },
  { label: "Investment", href: "#pricing" },
];

export function Nav({ cmsData }: { cmsData?: any }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border/60 bg-carbon/80 py-3 backdrop-blur-xl"
          : "border-b border-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-[88rem] items-center justify-between px-6 lg:px-10">
        <a href="#top" className="group flex items-center gap-3">
          <span className="block h-6 w-[2px] bg-crimson transition-all duration-500 group-hover:h-8" />
          <span className="font-display text-sm font-extrabold tracking-[0.32em] text-foreground uppercase">
            Iron Code
          </span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-[0.8rem] font-medium tracking-wide text-muted-foreground transition-colors duration-300 hover:text-foreground after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-crimson after:transition-all after:duration-300 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#apply"
          className="group relative overflow-hidden border border-steel/25 px-5 py-2.5 text-[0.7rem] font-bold tracking-[0.2em] text-foreground uppercase transition-colors duration-300 hover:border-crimson"
        >
          <span className="absolute inset-0 -translate-y-full bg-crimson transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
          <span className="relative">Apply</span>
        </a>
      </div>
    </header>
  );
}

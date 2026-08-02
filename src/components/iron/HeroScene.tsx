import { Suspense, lazy, useEffect, useState } from "react";

const MonolithScene = lazy(() => import("./MonolithScene"));

export function HeroScene({ cmsData }: { cmsData?: any }) {
  const [state, setState] = useState<"off" | "low" | "full">("off");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const cores = navigator.hardwareConcurrency ?? 4;
    const small = window.matchMedia("(max-width: 768px)").matches;
    const id = window.setTimeout(() => setState(cores <= 4 || small ? "low" : "full"), 250);
    return () => window.clearTimeout(id);
  }, []);

  if (state === "off") return null;

  return (
    <Suspense fallback={null}>
      <MonolithScene lowPower={state === "low"} />
    </Suspense>
  );
}

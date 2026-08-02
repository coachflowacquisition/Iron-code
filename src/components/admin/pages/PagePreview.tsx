"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Select } from "@/components/admin/ui/Select";
import { normalizeSlug, type PageSection } from "@/components/admin/pages/types";
import { DirectLandingRenderer } from "@/components/landing/DirectLandingRenderer";
import { homepageDefaults } from "@/content/homepage";
import { buildCmsPageHtml } from "@/utils/cmsPageHtml";

type Props = {
  slug: string;
  mode: "desktop" | "tablet" | "mobile";
  onModeChange: (mode: "desktop" | "tablet" | "mobile") => void;
  sections: PageSection[];
};

const DEVICE_WIDTHS = { desktop: 1440, tablet: 768, mobile: 375 } as const;

export function PagePreview({ slug, mode, onModeChange, sections }: Props) {
  const normalizedSlug = normalizeSlug(slug);
  const cmsHtml = useMemo(
    () => buildCmsPageHtml({ slug: normalizedSlug, sections }),
    [normalizedSlug, sections],
  );
  const deviceWidth = DEVICE_WIDTHS[mode];
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    function recalc() {
      if (!el) return;
      const availW = Math.max(el.clientWidth - 24, 100);
      setScale(Math.min(1, availW / deviceWidth));
    }
    recalc();
    const ro = new ResizeObserver(recalc);
    ro.observe(el);
    return () => ro.disconnect();
  }, [deviceWidth]);

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5">
      <div className="flex items-center justify-between border-b border-white/10 bg-[var(--cf-secondary)]/60 px-4 py-3 text-sm">
        <div className="font-bold text-white">Preview - /p/{normalizedSlug || "(slug)"}</div>
        <Select
          label=""
          value={mode}
          onChange={(e) => onModeChange(e.target.value as any)}
          options={[
            { value: "desktop", label: "Desktop" },
            { value: "tablet", label: "Tablet" },
            { value: "mobile", label: "Mobile" },
          ]}
        />
      </div>
      <div
        ref={containerRef}
        className="relative flex min-h-0 flex-1 items-start justify-center overflow-auto p-3"
      >
        <div
          style={{
            width: deviceWidth,
            flexShrink: 0,
            borderRadius: 12,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.1)",
            background: "#0A0F1E",
            boxShadow: "0 18px 50px rgba(0,0,0,0.55)",
            transform: `scale(${scale})`,
            transformOrigin: "top center",
          }}
        >
          <DirectLandingRenderer
            content={homepageDefaults}
            cmsHtml={cmsHtml}
            device={mode}
            context="admin-preview"
            className="h-full w-full"
          />
        </div>
      </div>
    </div>
  );
}

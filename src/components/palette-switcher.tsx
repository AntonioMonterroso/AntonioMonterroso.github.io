"use client";

import type { MouseEvent } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { palettes } from "@/lib/site";
import { usePrefs, useT } from "@/components/prefs";

export function PaletteSwitcher({ size = "sm", className }: { size?: "sm" | "lg"; className?: string }) {
  const { palette, setPalette } = usePrefs();
  const t = useT();
  const choose = (id: (typeof palettes)[number]["id"]) => (e: MouseEvent<HTMLButtonElement>) => {
    const swatch = e.currentTarget.querySelector(".pv") ?? e.currentTarget;
    const r = swatch.getBoundingClientRect();
    setPalette(id, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };
  return (
    <div role="group" aria-label={t("Colores de la página", "Page colors")} className={cn("pvs", size === "lg" ? "pvs-lg" : "pvs-sm", className)}>
      {palettes.map((p) => (
        <button
          key={p.id}
          type="button"
          className="pv-opt"
          aria-pressed={palette === p.id}
          aria-label={size === "sm" ? t(`Colores ${p.es}`, `${p.en} colors`) : undefined}
          onClick={choose(p.id)}
        >
          <span className="pv" aria-hidden="true" style={{ ["--pv-ink" as string]: p.ink, ["--pv-ac" as string]: p.accent, ["--pv-a2" as string]: p.a2 }}>
            <i className="pv-bar" />
            <i className="pv-l1" />
            <i className="pv-l2" />
            <i className="pv-btn" />
            <b className="pv-check"><Check aria-hidden="true" /></b>
          </span>
          <span className="pv-name">{t(p.es, p.en)}</span>
        </button>
      ))}
    </div>
  );
}

export function LangToggle() {
  const { lang, setLang } = usePrefs();
  return (
    <div role="group" aria-label="Idioma / Language" className="flex items-center">
      <button type="button" className="lang-btn" aria-pressed={lang === "es"} onClick={() => setLang("es")}>
        ES
      </button>
      <span aria-hidden="true" className="text-[var(--line-strong)]">/</span>
      <button type="button" className="lang-btn" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
        EN
      </button>
    </div>
  );
}

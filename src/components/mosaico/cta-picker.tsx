"use client";

import { ArrowRight, LayoutDashboard, MonitorSmartphone, Plus, Sheet, ShoppingBag, Workflow, type LucideIcon } from "lucide-react";
import { projectTypes, type ProjectType } from "@/lib/site";
import { usePrefs, useT } from "@/components/prefs";

const icons: Record<ProjectType, LucideIcon> = {
  web: MonitorSmartphone,
  tienda: ShoppingBag,
  panel: LayoutDashboard,
  excel: Sheet,
  erp: Workflow,
  otro: Plus,
};

export function CtaPicker() {
  const { projectType, setProjectType, requestQuote } = usePrefs();
  const t = useT();
  return (
    <div className="qk">
      <div className="qk-grid" role="group" aria-label={t("¿Qué necesitas?", "What do you need?")}>
        {projectTypes.map((p) => {
          const Icon = icons[p.id];
          const on = p.id === projectType;
          return (
            <button key={p.id} type="button" className="qk-opt" aria-pressed={on} onClick={() => setProjectType(p.id)}>
              <span className="qk-ico"><Icon className="size-[1.1rem]" aria-hidden="true" /></span>
              <span className="qk-txt">{t(p.es, p.en)}</span>
            </button>
          );
        })}
      </div>
      <a
        href="#contacto"
        className="qk-go"
        onClick={(e) => {
          e.preventDefault();
          requestQuote();
        }}
      >
        {t("Cotizar", "Get a quote")}
        <span className="mo-btn-round"><ArrowRight className="size-4" aria-hidden="true" /></span>
      </a>
    </div>
  );
}

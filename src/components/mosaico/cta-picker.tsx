"use client";

import { useRef } from "react";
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
  const { projectType, setProjectType, requestQuote, quoteNote, setQuoteNote } = usePrefs();
  const t = useT();
  const noteRef = useRef<HTMLTextAreaElement>(null);
  const other = projectType === "otro";
  const choose = (id: ProjectType) => {
    setProjectType(id);
    if (id === "otro" && window.matchMedia("(pointer: fine)").matches) {
      setTimeout(() => noteRef.current?.focus({ preventScroll: true }), 60);
    }
  };
  return (
    <div className="qk">
      <div className="qk-grid" role="group" aria-label={t("¿Qué necesitas?", "What do you need?")}>
        {projectTypes.map((p) => {
          const Icon = icons[p.id];
          const on = p.id === projectType;
          return (
            <button key={p.id} type="button" className="qk-opt" aria-pressed={on} onClick={() => choose(p.id)}>
              <span className="qk-ico"><Icon className="size-[1.1rem]" aria-hidden="true" /></span>
              <span className="qk-txt">{t(p.es, p.en)}</span>
            </button>
          );
        })}
      </div>
      <div className="qk-note" data-open={other || undefined} inert={!other}>
        <div>
          <label htmlFor="qk-note">{t("Cuéntanos tu idea", "Tell us your idea")}</label>
          <textarea
            ref={noteRef}
            id="qk-note"
            rows={3}
            value={quoteNote}
            onChange={(e) => setQuoteNote(e.target.value)}
            placeholder={t("Quiero una app para que mis clientes…", "I want an app so my customers can…")}
          />
        </div>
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

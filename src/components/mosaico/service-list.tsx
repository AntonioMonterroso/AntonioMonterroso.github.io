"use client";

import { useState } from "react";
import { ChevronDown, LayoutDashboard, MonitorSmartphone, Sheet, ShoppingBag, Workflow } from "lucide-react";
import { T } from "@/components/t";
import { services } from "@/components/services";

const icons = { web: MonitorSmartphone, panel: LayoutDashboard, excel: Sheet, erp: Workflow, shop: ShoppingBag };

export function ServiceList() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <ul>
      {services.map((s) => {
        const Icon = icons[s.art];
        const on = open === s.n;
        return (
          <li key={s.n} className="mo-svl-row" data-open={on || undefined}>
            <h3 className="mo-svl-h">
              <button
                type="button"
                className="mo-svl-head"
                aria-expanded={on}
                aria-controls={`svl-${s.n}`}
                onClick={() => setOpen(on ? null : s.n)}
              >
                <span className="mo-svl-ico"><Icon className="size-5" aria-hidden="true" /></span>
                <span className="mo-svl-title"><T es={s.title.es} en={s.title.en} /></span>
                <ChevronDown className="mo-svl-chev size-5" aria-hidden="true" />
              </button>
            </h3>
            <div id={`svl-${s.n}`} className="mo-svl-more">
              <div>
                <p className="mo-svl-text"><T es={s.short.es} en={s.short.en} /></p>
              </div>
            </div>
            <ul className="mo-tags mo-svl-tags">
              {s.tags.map((t) => (
                <li key={t.es}><T es={t.es} en={t.en} /></li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}

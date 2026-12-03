"use client";

import { useEffect, useRef, useState } from "react";
import { Boxes, ChevronLeft, ChevronRight, FileText, LayoutDashboard, MonitorSmartphone, Sheet, ShoppingBag, Workflow } from "lucide-react";
import { usePrefs } from "@/components/prefs";
import { PreviewWindow } from "@/components/mosaico/live-preview";

const STEP = 4800;

const tabs = [
  { icon: MonitorSmartphone, es: "Páginas web", en: "Websites", d: { es: "Que explican lo que haces y te traen mensajes.", en: "That explain what you do and bring you messages." } },
  { icon: ShoppingBag, es: "Tienda en línea", en: "Online store", d: { es: "Tu catálogo con carrito y pagos.", en: "Your catalog with cart and payments." } },
  { icon: LayoutDashboard, es: "Paneles", en: "Admin panels", d: { es: "Ventas, clientes y pagos en un solo lugar.", en: "Sales, clients and payments in one place." } },
  { icon: Sheet, es: "Excel y VBA", en: "Excel & VBA", d: { es: "Tu Excel de siempre, trabajando solo.", en: "Your usual Excel, running itself." } },
  { icon: Workflow, es: "ERP", en: "ERP", d: { es: "Toda tu empresa conectada.", en: "Your whole company, connected." } },
  { icon: Boxes, es: "Inventario", en: "Inventory", d: { es: "Qué tienes, qué apartaron y qué se vendió.", en: "What you have, what's reserved, what sold." } },
  { icon: FileText, es: "Reportes", en: "Reports", d: { es: "El reporte del mes en un clic.", en: "The monthly report in one click." } },
];

/** Vitrina de la portada: servicios a la izquierda y la pantalla de ese servicio dibujándose a la derecha. */
export function Vitrina() {
  const { lang } = usePrefs();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const resume = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView) return;
    const id = setTimeout(() => setI((n) => (n + 1) % tabs.length), STEP);
    return () => clearTimeout(id);
  }, [i, paused, inView]);

  useEffect(() => () => { if (resume.current) clearTimeout(resume.current); }, []);

  const pick = (k: number) => {
    setI(k);
    setPaused(true);
    if (resume.current) clearTimeout(resume.current);
    resume.current = setTimeout(() => setPaused(false), 12000);
  };

  const running = !paused && inView;
  return (
    <div className="vt" ref={box} style={{ ["--step" as string]: `${STEP}ms` }}>
      <div className="vt-tabs" role="tablist" aria-label={lang === "en" ? "What we build" : "Lo que hacemos"}>
        {tabs.map((t, k) => {
          const Icon = t.icon;
          const on = k === i;
          return (
            <button
              key={t.es}
              type="button"
              role="tab"
              id={`vt-tab-${k}`}
              aria-selected={on}
              aria-controls="vt-panel"
              className="vt-tab"
              onClick={() => pick(k)}
            >
              <span className="vt-ico"><Icon className="size-[1.15rem]" aria-hidden="true" /></span>
              <span className="vt-txt">
                <b>{lang === "en" ? t.en : t.es}</b>
                <small>{lang === "en" ? t.d.en : t.d.es}</small>
              </span>
              <span className="vt-progress" aria-hidden="true">
                {on ? <i key={`${k}-${running}`} data-run={running || undefined} /> : null}
              </span>
            </button>
          );
        })}
      </div>
      <div className="vt-mini">
        <button type="button" className="vt-mini-btn" aria-label={lang === "en" ? "Previous" : "Anterior"} onClick={() => pick((i + tabs.length - 1) % tabs.length)}>
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <div className="vt-mini-mid" aria-live="polite">
          <b>{lang === "en" ? tabs[i].en : tabs[i].es}</b>
          <span className="vt-mini-dots" aria-hidden="true">
            {tabs.map((t, k) => <i key={t.es} data-on={k === i || undefined} />)}
          </span>
        </div>
        <button type="button" className="vt-mini-btn" aria-label={lang === "en" ? "Next" : "Siguiente"} onClick={() => pick((i + 1) % tabs.length)}>
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
      <div id="vt-panel" role="tabpanel" aria-labelledby={`vt-tab-${i}`} className="vt-panel">
        <PreviewWindow i={i} label={lang === "en" ? "Live" : "En vivo"} />
      </div>
    </div>
  );
}

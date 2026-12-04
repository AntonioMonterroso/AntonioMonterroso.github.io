"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, Boxes, CalendarDays, Calculator, ChevronLeft, ChevronRight, FileText, FolderOpen, Gift, LayoutDashboard, MonitorSmartphone, Receipt, Sheet, ShoppingBag, Smartphone, Users, UtensilsCrossed, Workflow } from "lucide-react";
import { usePrefs } from "@/components/prefs";
import { PreviewWindow } from "@/components/mosaico/live-preview";

const STEP = 4800;

const tabs = [
  { icon: MonitorSmartphone, es: "Páginas web", en: "Websites", d: { es: "Explican lo que haces y te traen mensajes.", en: "They explain what you do and bring you messages." } },
  { icon: ShoppingBag, es: "Tienda en línea", en: "Online store", d: { es: "Catálogo con carrito y pagos.", en: "Catalog with cart and payments." } },
  { icon: UtensilsCrossed, es: "Menú digital", en: "Digital menu", d: { es: "Con código QR y pedidos.", en: "With a QR code and orders." } },
  { icon: CalendarDays, es: "Citas y reservas", en: "Bookings", d: { es: "Tu cliente elige día y hora.", en: "Clients pick the day and time." } },
  { icon: Calculator, es: "Cotizador", en: "Quote builder", d: { es: "Precios armados al momento.", en: "Prices built on the spot." } },
  { icon: Gift, es: "Tarjeta de puntos", en: "Loyalty card", d: { es: "Sellos en la Wallet del celular.", en: "Stamps in the phone's wallet." } },
  { icon: Smartphone, es: "Apps de celular", en: "Phone apps", d: { es: "Tu sistema en el teléfono.", en: "Your system on the phone." } },
  { icon: FolderOpen, es: "Portal de clientes", en: "Client portal", d: { es: "Cada cliente ve lo suyo.", en: "Each client sees their own." } },
  { icon: LayoutDashboard, es: "Paneles", en: "Admin panels", d: { es: "Ventas, clientes y pagos juntos.", en: "Sales, clients and payments together." } },
  { icon: Sheet, es: "Excel y VBA", en: "Excel & VBA", d: { es: "Tu Excel, trabajando solo.", en: "Your Excel, running itself." } },
  { icon: Workflow, es: "ERP", en: "ERP", d: { es: "Toda tu empresa conectada.", en: "Your whole company, connected." } },
  { icon: Boxes, es: "Inventario", en: "Inventory", d: { es: "Qué tienes y qué se vendió.", en: "What you have and what sold." } },
  { icon: Receipt, es: "Facturación FEL", en: "E-invoicing", d: { es: "Facturas sin entrar a la SAT.", en: "Invoices without the tax portal." } },
  { icon: Users, es: "Planillas", en: "Payroll", d: { es: "Sueldos, IGSS y boletas.", en: "Salaries, social security, slips." } },
  { icon: FileText, es: "Reportes", en: "Reports", d: { es: "El reporte del mes en un clic.", en: "The monthly report in one click." } },
  { icon: Bot, es: "Automatización", en: "Automation", d: { es: "Robots para tareas repetidas.", en: "Bots for repetitive tasks." } },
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
          <span className="vt-mini-count">{String(i + 1).padStart(2, "0")} / {tabs.length}</span>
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

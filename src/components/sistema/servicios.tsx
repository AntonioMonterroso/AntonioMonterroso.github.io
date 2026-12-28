"use client";

import { useState, type MouseEvent, type CSSProperties, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { ChevronDown, LayoutDashboard, MonitorSmartphone, Plus, Sheet, ShoppingBag, Workflow } from "lucide-react";
import { useT } from "@/components/prefs";
import { sistema } from "@/lib/site";

const n = (i: number, extra?: Record<string, string | number>) => ({ "--n": i, ...extra }) as CSSProperties;
const iconos = [MonitorSmartphone, LayoutDashboard, Sheet, Workflow, ShoppingBag];
const barras = [42, 58, 36, 70, 54, 82, 100];

function Mensajes() {
  const t = useT();
  return (
    <div className="ss-ui">
      <div className="ss-glo" style={n(0)}>{t("Hola, ¿hacen pasteles para el sábado?", "Hi, do you make cakes for Saturday?")}</div>
      <div className="ss-glo ss-yo" style={n(1)}>{t("Sí. ¿Para cuántas personas?", "We do. For how many people?")}</div>
      <div className="ss-glo" style={n(2)}>{t("Para 20. ¿Me cotizan?", "For 20. Can I get a quote?")}</div>
    </div>
  );
}

function Panel() {
  const t = useT();
  return (
    <div className="ss-ui">
      <div className="ss-fila"><span>{t("Ventas de hoy", "Today's sales")}</span><span>{t("6 citas", "6 bookings")}</span></div>
      <div className="ss-gr">Q 1,350.00</div>
      <div className="ss-bar" aria-hidden="true">
        {barras.map((v, i) => <i key={i} data-hoy={i === barras.length - 1 || undefined} style={n(i, { "--v": v })} />)}
      </div>
    </div>
  );
}

function Hoja() {
  const t = useT();
  const celdas = [t("Semana", "Week"), t("Ventas", "Sales"), t("Gastos", "Costs"), "1", "4,200", "1,100", "2", "3,850", "900", "Total", "8,050", "2,000"];
  return (
    <div className="ss-ui">
      <div className="ss-fila"><strong>{t("Reporte del mes", "Monthly report")}</strong><b>{t("Listo", "Ready")}</b></div>
      <div className="ss-tab">
        {celdas.map((c, i) => <span key={i} data-cel={i % 3 ? "" : undefined} style={n(i / 4)}>{c}</span>)}
      </div>
    </div>
  );
}

function Red() {
  const t = useT();
  const areas = [t("Inventario", "Inventory"), t("Ventas", "Sales"), t("Compras", "Buying"), t("Planillas", "Payroll"), t("Conta", "Books"), t("Reportes", "Reports")];
  return (
    <div className="ss-ui">
      <strong>{t("Todo conectado", "All connected")}</strong>
      <div className="ss-red">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path vectorEffect="non-scaling-stroke" d="M16 25H84V75H16ZM50 25V75" /></svg>
        {areas.map((a, i) => <span key={a} data-centro={i === 1 || undefined}>{a}</span>)}
      </div>
      <div className="ss-fila"><span>{t("Se vende un pastel", "A cake is sold")}</span><b>{t("Baja el inventario", "Stock goes down")}</b></div>
    </div>
  );
}

function Carrito() {
  const t = useT();
  const [c, setC] = useState(1);
  const total = `Q ${(c * 150).toLocaleString("en-US")}.00`;
  const agregar = t("Agregar otra camisa", "Add another shirt");
  return (
    <div className="ss-ui">
      <div className="ss-fila"><strong>{t("Tu carrito", "Your cart")}</strong><b aria-live="polite">{c} {c > 1 ? t("camisas", "shirts") : t("camisa", "shirt")}</b></div>
      <div className="ss-prod">
        <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M36 22 18 34l8 16 8-4v34h32V46l8 4 8-16-18-12c-4 8-24 8-28 0Z" /></svg>
        <div><p>{t("Camisa, talla M", "Shirt, size M")}</p><p><b>Q 150.00</b></p></div>
      </div>
      <div className="ss-fila">
        <span key={c} className="ss-gr ss-nu">{total}</span>
        <button type="button" className="ss-mas" aria-label={agregar} title={agregar} onClick={() => setC((x) => (x % 9) + 1)}><Plus aria-hidden="true" /></button>
      </div>
    </div>
  );
}

const demos: (() => ReactNode)[] = [Mensajes, Panel, Hoja, Red, Carrito];

export function Servicios() {
  const t = useT();
  const [k, setK] = useState(0);
  const tocar = (e: MouseEvent<HTMLButtonElement>, i: number) => {
    const boton = e.currentTarget;
    const celular = window.matchMedia("(max-width: 899px)").matches;
    const antes = boton.getBoundingClientRect().top;
    flushSync(() => setK(celular && i === k ? -1 : i));
    const salto = boton.getBoundingClientRect().top - antes;
    if (celular && Math.abs(salto) > 1) window.scrollBy({ top: salto, behavior: "instant" });
  };
  return (
    <section id="servicios" className="ss ss-servicios" aria-labelledby="servicios-title">
      <div className="ss-an">
        <div className="ss-cab">
          <h2 id="servicios-title">{t("Una página web tiene que verse bien. Y también trabajar.", "A website has to look good. And it has to work, too.")}</h2>
          <p className="ss-lead">{t("El diseño es lo primero que ve tu cliente. Detrás, la misma página puede cobrar, agendar, llevar tu inventario y ahorrarte horas de Excel.", "Design is the first thing your customer sees. Behind it, the same site can take payments, book appointments, track inventory and save you hours of Excel.")}</p>
        </div>
        <div className="ss-serv">
          {sistema.servicios.map((s, i) => {
            const Demo = demos[i];
            const Icono = iconos[i];
            return (
              <div key={s.nombre.es} className="ss-sv" data-on={i === k || undefined}>
                <h3><button type="button" aria-expanded={i === k} aria-controls={`servicio-${i}`} title={t("Ver este servicio", "See this service")} onClick={(e) => tocar(e, i)}><Icono aria-hidden="true" /><span>{t(s.nombre.es, s.nombre.en)}</span><ChevronDown aria-hidden="true" /></button></h3>
                <div className="ss-pan" id={`servicio-${i}`}>
                  <Demo />
                  <p>{t(s.texto.es, s.texto.en)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

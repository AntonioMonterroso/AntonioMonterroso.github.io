"use client";

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { BarChart3, Boxes, FileText, LayoutDashboard, Package, Plus, ShoppingBag, ShoppingCart, Sheet, Users, Wallet } from "lucide-react";

/** Escalón de la animación: cada pieza entra un poco después de la anterior. */
const st = (i: number) => ({ ["--i" as string]: i }) as CSSProperties;

export const scenes: { url: string; es: string; en: string; draw: () => ReactNode }[] = [
  {
    url: "tuempresa.com",
    es: "Una página web que vende",
    en: "A website that sells",
    draw: () => (
      <div className="lv-web">
        <div className="lv-nav lv-in" style={st(0)}><i /><span /><span /><span /><b /></div>
        <div className="lv-hero">
          <div>
            <span className="lv-bar lv-bar-xl lv-in" style={st(1)} />
            <span className="lv-bar lv-bar-lg lv-in" style={st(2)} />
            <span className="lv-bar lv-bar-sm lv-in" style={st(3)} />
            <span className="lv-pill lv-in" style={st(4)} data-target><ShoppingCart size={12} aria-hidden /> Comprar</span>
          </div>
          <div className="lv-img lv-in" style={st(3)} />
        </div>
        <div className="lv-cards">
          {[0, 1, 2].map((k) => (
            <div key={k} className="lv-card lv-in" style={st(5 + k)}><div className="lv-thumb" /><span className="lv-bar" /></div>
          ))}
        </div>
      </div>
    ),
  },
  {
    url: "tienda.tuempresa.com",
    es: "Una tienda en línea",
    en: "An online store",
    draw: () => (
      <div className="lv-shop">
        <div className="lv-shop-head lv-in" style={st(0)}>
          <i />
          <span className="lv-bar lv-bar-sm" />
          <span className="lv-cart"><ShoppingBag size={14} aria-hidden /><em>1</em></span>
        </div>
        <div className="lv-shop-banner lv-in" style={st(1)}><span /><span /></div>
        <div className="lv-shop-grid">
          {[0, 1, 2, 3].map((k) => (
            <div key={k} className="lv-prod lv-in" style={st(2 + k)}>
              <div className="lv-thumb" />
              <span className="lv-bar" />
              <div className="lv-prod-foot">
                <b />
                <span className="lv-add" data-target={k === 1 ? "" : undefined}><Plus size={11} aria-hidden /></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    url: "panel.tuempresa.com",
    es: "Un panel administrativo",
    en: "An admin panel",
    draw: () => (
      <div className="lv-panel">
        <aside className="lv-side lv-in" style={st(0)}>
          {[LayoutDashboard, Users, Wallet, Package, BarChart3].map((I, k) => (
            <span key={k} className={k === 0 ? "on" : undefined} data-target={k === 3 ? "" : undefined}><I size={13} aria-hidden /></span>
          ))}
        </aside>
        <div className="lv-main">
          <div className="lv-kpis">
            {[0, 1, 2].map((k) => (
              <div key={k} className="lv-kpi lv-in" style={st(1 + k)}><span className="lv-bar lv-bar-sm" /><span className="lv-bar lv-bar-num" /></div>
            ))}
          </div>
          <div className="lv-chart lv-in" style={st(4)}>
            {[38, 56, 44, 70, 62, 84, 76, 92].map((h, k) => (
              <i key={k} style={{ ["--h" as string]: `${h}%`, ["--i" as string]: 5 + k } as CSSProperties} />
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    url: "Ventas.xlsm",
    es: "Excel que trabaja solo",
    en: "Excel that runs itself",
    draw: () => (
      <div className="lv-xls">
        <div className="lv-xls-bar lv-in" style={st(0)}><Sheet size={13} aria-hidden /> <span className="lv-macro" data-target>▶ Generar reporte</span></div>
        <div className="lv-grid">
          {Array.from({ length: 30 }, (_, k) => (
            <i key={k} className={`lv-cell ${k % 6 === 0 ? "lv-cell-h" : ""} ${k >= 24 ? "lv-cell-t" : ""}`} style={st(1 + Math.floor(k / 2))} />
          ))}
        </div>
      </div>
    ),
  },
  {
    url: "erp.tuempresa.com",
    es: "Un ERP completo",
    en: "A full ERP",
    draw: () => (
      <div className="lv-erp">
        <svg viewBox="0 0 300 180" preserveAspectRatio="none" aria-hidden="true">
          {[[60, 40], [240, 40], [42, 140], [258, 140], [150, 162]].map(([x, y], k) => (
            <path key={k} className="lv-line" d={`M150 85 L${x} ${y}`} pathLength={1} style={st(1 + k)} />
          ))}
        </svg>
        <span className="lv-hub lv-in" style={st(0)} data-target>ERP</span>
        {[
          ["Inventario", "a"], ["Ventas", "b"], ["Compras", "c"], ["Contabilidad", "d"], ["Planillas", "e"],
        ].map(([n, pos], k) => (
          <span key={n} className={`lv-node lv-node-${pos} lv-in`} style={st(3 + k)}>{n}</span>
        ))}
      </div>
    ),
  },
  {
    url: "inventario.tuempresa.com",
    es: "Control de inventario",
    en: "Inventory control",
    draw: () => (
      <div className="lv-inv">
        <div className="lv-inv-head lv-in" style={st(0)}><Boxes size={14} aria-hidden /><span className="lv-bar lv-bar-sm" /><b data-target>+ Nuevo</b></div>
        {["En inventario", "Reservado", "Vendido", "En inventario"].map((s, k) => (
          <div key={k} className="lv-row lv-in" style={st(1 + k)}>
            <i className="lv-dot" />
            <span className="lv-bar" />
            <em className={`lv-state lv-state-${s === "Vendido" ? "v" : s === "Reservado" ? "r" : "i"}`}>{s}</em>
          </div>
        ))}
      </div>
    ),
  },
  {
    url: "Reporte mensual.pdf",
    es: "Reportes en un clic",
    en: "One-click reports",
    draw: () => (
      <div className="lv-rep">
        <div className="lv-doc lv-in" style={st(0)}>
          <div className="lv-doc-head"><FileText size={14} aria-hidden /><span className="lv-bar lv-bar-sm" /></div>
          <svg viewBox="0 0 200 80" aria-hidden="true">
            <path className="lv-line lv-line-chart" d="M4 70 L36 52 L68 58 L100 34 L132 40 L164 18 L196 10" pathLength={1} style={st(2)} />
          </svg>
          <span className="lv-bar lv-in" style={st(4)} />
          <span className="lv-bar lv-bar-lg lv-in" style={st(5)} />
          <span className="lv-bar lv-bar-sm lv-in" style={st(6)} />
        </div>
        <span className="lv-pill lv-in" style={st(7)} data-target><FileText size={12} aria-hidden /> Descargar PDF</span>
      </div>
    ),
  },
];

/** Ventana de navegador que dibuja la escena `i`; un cursor va y «hace clic» en el botón de la escena. */
export function PreviewWindow({ i, label }: { i: number; label: string }) {
  const sc = scenes[i];
  const stage = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const st = stage.current;
    const cu = cursor.current;
    if (!st || !cu) return;
    const place = () => {
      const t = st.querySelector<HTMLElement>("[data-target]");
      if (!t) return;
      const a = st.getBoundingClientRect();
      const b = t.getBoundingClientRect();
      cu.style.setProperty("--cx", `${b.left - a.left + b.width * 0.55}px`);
      cu.style.setProperty("--cy", `${b.top - a.top + b.height * 0.6}px`);
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(st);
    return () => ro.disconnect();
  }, [i]);

  return (
    <figure className="lv" aria-label={label}>
      <div className="lv-chrome">
        <span className="lv-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="lv-url">{sc.url}</span>
        <span className="lv-live"><i aria-hidden="true" />{label}</span>
      </div>
      <div className="lv-stage" key={i} ref={stage}>
        {sc.draw()}
        <span className="lv-cursor" ref={cursor} aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M4 2l15 9-6.5 1.6L9.6 19z" /></svg>
          <i />
        </span>
      </div>
    </figure>
  );
}

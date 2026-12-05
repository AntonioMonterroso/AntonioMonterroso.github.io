"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { BadgeCheck, BarChart3, Bell, Bot, Boxes, Calculator, CalendarDays, Check, Clock, Download, FileText, FolderOpen, LayoutDashboard, Package, Plus, Receipt, Send, ShoppingBag, ShoppingCart, Sheet, Users, UtensilsCrossed, Wallet } from "lucide-react";

/** Escalón de la animación: cada pieza entra un poco después de la anterior. */
const st = (i: number) => ({ ["--i" as string]: i }) as CSSProperties;

type Scene = { url: string; es: string; en: string; ok: { es: string; en: string }; draw: () => ReactNode };

const web: Scene = {
    url: "tuempresa.com",
    es: "Una página web que vende",
    en: "A website that sells",
    ok: { es: "Pedido recibido", en: "Order received" },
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
  };
const shop: Scene = {
    url: "tienda.tuempresa.com",
    es: "Una tienda en línea",
    en: "An online store",
    ok: { es: "Agregado al carrito", en: "Added to cart" },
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
  };
const panel: Scene = {
    url: "panel.tuempresa.com",
    es: "Un panel administrativo",
    en: "An admin panel",
    ok: { es: "Inventario abierto", en: "Inventory opened" },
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
  };
const xls: Scene = {
    url: "Ventas.xlsm",
    es: "Excel que trabaja solo",
    en: "Excel that runs itself",
    ok: { es: "Reporte generado", en: "Report generated" },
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
  };
const erp: Scene = {
    url: "erp.tuempresa.com",
    es: "Un ERP completo",
    en: "A full ERP",
    ok: { es: "Todo sincronizado", en: "Everything synced" },
    draw: () => (
      <div className="lv-erp">
        <svg viewBox="0 0 300 180" preserveAspectRatio="none" aria-hidden="true">
          {[[60, 40], [240, 40], [42, 140], [258, 140], [150, 162]].map(([x, y], k) => (
            <path key={k} className="lv-line lv-line-erp" d={`M150 85 L${x} ${y}`} style={st(1 + k)} />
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
  };
const inv: Scene = {
    url: "inventario.tuempresa.com",
    es: "Control de inventario",
    en: "Inventory control",
    ok: { es: "Producto agregado", en: "Product added" },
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
  };
const rep: Scene = {
    url: "Reporte mensual.pdf",
    es: "Reportes en un clic",
    en: "One-click reports",
    ok: { es: "PDF descargado", en: "PDF downloaded" },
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
  };

const menu: Scene = {
  url: "menu.turestaurante.com",
  es: "Un menú digital",
  en: "A digital menu",
  ok: { es: "Pedido enviado a cocina", en: "Order sent to the kitchen" },
  draw: () => (
    <div className="lv-menu">
      <div className="lv-qr lv-in" style={st(0)}>
        {Array.from({ length: 49 }, (_, k) => (
          <i key={k} data-on={[0, 1, 2, 4, 5, 6, 7, 13, 14, 20, 9, 11, 17, 23, 25, 31, 33, 35, 39, 41, 42, 43, 44, 46, 47, 48, 28, 34, 22, 16].includes(k) || undefined} />
        ))}
      </div>
      <div className="lv-menu-list">
        {[0, 1, 2].map((k) => (
          <div key={k} className="lv-dish lv-in" style={st(1 + k)}>
            <div className="lv-thumb" />
            <span className="lv-bar" />
            <b />
          </div>
        ))}
        <span className="lv-pill lv-in" style={st(5)} data-target><UtensilsCrossed size={12} aria-hidden /> Pedir</span>
      </div>
    </div>
  ),
};

const citas: Scene = {
  url: "citas.tuempresa.com",
  es: "Citas en línea",
  en: "Online booking",
  ok: { es: "Cita reservada", en: "Booking confirmed" },
  draw: () => (
    <div className="lv-cal">
      <div className="lv-month lv-in" style={st(0)}>
        <div className="lv-cal-head"><CalendarDays size={14} aria-hidden /><span className="lv-bar lv-bar-sm" /></div>
        <div className="lv-days">
          {Array.from({ length: 28 }, (_, k) => (
            <i key={k} data-on={k === 17 || undefined} data-off={[0, 6, 7, 13, 14, 20, 21, 27].includes(k) || undefined} />
          ))}
        </div>
      </div>
      <div className="lv-slots">
        {["9:00", "10:30", "12:00", "15:30"].map((h, k) => (
          <span key={h} className="lv-slot lv-in" style={st(1 + k)} data-on={k === 1 || undefined}><Clock size={11} aria-hidden /> {h}</span>
        ))}
        <span className="lv-pill lv-in" style={st(6)} data-target><Check size={12} aria-hidden /> Reservar</span>
      </div>
    </div>
  ),
};

const cotiza: Scene = {
  url: "cotiza.tuempresa.com",
  es: "Un cotizador",
  en: "A quote builder",
  ok: { es: "Cotización enviada", en: "Quote sent" },
  draw: () => (
    <div className="lv-quote">
      <div className="lv-opts">
        {[true, false, true, true].map((on, k) => (
          <div key={k} className="lv-opt lv-in" style={st(k)} data-on={on || undefined}>
            <i>{on ? <Check size={10} aria-hidden /> : null}</i>
            <span className="lv-bar" />
          </div>
        ))}
      </div>
      <div className="lv-total lv-in" style={st(4)}>
        <Calculator size={14} aria-hidden />
        <span className="lv-bar lv-bar-sm" />
        <span className="lv-bar lv-bar-num" />
        <span className="lv-pill" data-target><Send size={12} aria-hidden /> Enviar</span>
      </div>
    </div>
  ),
};

const puntos: Scene = {
  url: "Tarjeta de puntos",
  es: "Tarjeta de puntos",
  en: "Loyalty card",
  ok: { es: "Tarjeta en tu Wallet", en: "Card added to Wallet" },
  draw: () => (
    <div className="lv-loyal">
      <div className="lv-card-w">
        <div className="lv-card-top"><i /><span className="lv-bar lv-bar-sm" /><em className="lv-pts">+1</em></div>
        <div className="lv-stamps">
          {Array.from({ length: 8 }, (_, k) => (
            <i key={k} style={st(k)} data-on={k < 5 || undefined} data-new={k === 5 || undefined}><Check size={10} aria-hidden /></i>
          ))}
        </div>
        <span className="lv-glare" aria-hidden />
      </div>
      <span className="lv-pill lv-in" style={st(8)} data-target><Wallet size={12} aria-hidden /> Agregar a Wallet</span>
    </div>
  ),
};

const app: Scene = {
  url: "App de tu negocio",
  es: "Una app para el celular",
  en: "A phone app",
  ok: { es: "Pedido aceptado", en: "Order accepted" },
  draw: () => (
    <div className="lv-app">
      <div className="lv-phone lv-in" style={st(0)}>
        <span className="lv-bar lv-bar-sm" />
        {[0, 1, 2].map((k) => (
          <div key={k} className="lv-phone-card lv-in" style={st(1 + k)}><i /><span className="lv-bar" /></div>
        ))}
      </div>
      <div className="lv-toast lv-in" style={st(5)} data-target>
        <Bell size={13} aria-hidden />
        <span><b>Nuevo pedido</b><span className="lv-bar" /></span>
      </div>
    </div>
  ),
};

const portal: Scene = {
  url: "portal.tuempresa.com",
  es: "Un portal para tus clientes",
  en: "A client portal",
  ok: { es: "Documento descargado", en: "Document downloaded" },
  draw: () => (
    <div className="lv-inv">
      <div className="lv-inv-head lv-in" style={st(0)}><FolderOpen size={14} aria-hidden /><span className="lv-bar lv-bar-sm" /><i className="lv-avatar" /></div>
      {[0, 1, 2, 3].map((k) => (
        <div key={k} className="lv-row lv-in" style={st(1 + k)}>
          <FileText size={15} aria-hidden className="lv-row-ico" />
          <span className="lv-bar" />
          <span className="lv-dl" data-target={k === 1 ? "" : undefined}><Download size={12} aria-hidden /></span>
        </div>
      ))}
    </div>
  ),
};

const fel: Scene = {
  url: "Factura FEL",
  es: "Facturación electrónica",
  en: "E-invoicing",
  ok: { es: "Factura enviada", en: "Invoice sent" },
  draw: () => (
    <div className="lv-rep">
      <div className="lv-doc lv-in" style={st(0)}>
        <div className="lv-doc-head"><Receipt size={14} aria-hidden /><span className="lv-bar lv-bar-sm" /><em className="lv-badge lv-in" style={st(6)}><BadgeCheck size={11} aria-hidden /> FEL</em></div>
        {[0, 1, 2].map((k) => (
          <div key={k} className="lv-line-item lv-in" style={st(1 + k)}><span className="lv-bar" /><b /></div>
        ))}
        <div className="lv-line-item lv-line-total lv-in" style={st(4)}><span className="lv-bar lv-bar-sm" /><b /></div>
      </div>
      <span className="lv-pill lv-in" style={st(7)} data-target><Send size={12} aria-hidden /> Enviar al cliente</span>
    </div>
  ),
};

const planilla: Scene = {
  url: "Planilla del mes",
  es: "Planillas",
  en: "Payroll",
  ok: { es: "Boletas listas", en: "Pay slips ready" },
  draw: () => (
    <div className="lv-inv">
      <div className="lv-inv-head lv-in" style={st(0)}><Users size={14} aria-hidden /><span className="lv-bar lv-bar-sm" /><b data-target>Generar boletas</b></div>
      {[0, 1, 2, 3].map((k) => (
        <div key={k} className="lv-row lv-row-pay lv-in" style={st(1 + k)}>
          <i className="lv-dot lv-dot-round" />
          <span className="lv-bar" />
          <span className="lv-bar lv-bar-sm" />
          <em className="lv-state lv-state-i">IGSS</em>
        </div>
      ))}
    </div>
  ),
};

const robot: Scene = {
  url: "Tareas automáticas",
  es: "Automatización",
  en: "Automation",
  ok: { es: "Robot trabajando", en: "Bot running" },
  draw: () => (
    <div className="lv-inv">
      <div className="lv-inv-head lv-in" style={st(0)}><Bot size={15} aria-hidden /><span className="lv-bar lv-bar-sm" /><b data-target>▶ Iniciar</b></div>
      {[2, 4, 6, 8].map((d, k) => (
        <div key={k} className="lv-row lv-row-task" data-last={k === 3 || undefined}>
          <span className="lv-tick" style={st(d)}><Check size={11} aria-hidden /></span>
          <span className="lv-bar lv-in" style={st(k)} />
        </div>
      ))}
    </div>
  ),
};

export const scenes: Scene[] = [web, shop, menu, citas, cotiza, puntos, app, portal, panel, xls, erp, inv, fel, planilla, rep, robot];

/** Ventana de navegador que dibuja la escena `i`; un cursor va y «hace clic» en el botón de la escena. */
export function PreviewWindow({ i, label, lang }: { i: number; label: string; lang: string }) {
  const [cur, setCur] = useState(i);
  const [old, setOld] = useState<number | null>(null);
  if (i !== cur) {
    setOld(cur);
    setCur(i);
  }
  const sc = scenes[cur];
  const stage = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (old === null) return;
    const t = setTimeout(() => setOld(null), 420);
    return () => clearTimeout(t);
  }, [old, cur]);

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
  }, [cur]);

  const shown = old === null || old === cur ? [cur] : [old, cur];

  return (
    <figure className="lv" aria-label={label}>
      <div className="lv-chrome">
        <span className="lv-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="lv-url" key={cur}>{sc.url}</span>
        <span className="lv-live"><i aria-hidden="true" />{label}</span>
      </div>
      <div className="lv-body">
        {shown.map((k) => {
          const on = k === cur;
          const s = scenes[k];
          return (
            <div className={on ? "lv-stage" : "lv-stage lv-leave"} key={k} ref={on ? stage : undefined} aria-hidden={on ? undefined : true}>
              {s.draw()}
              <span className="lv-cursor" ref={on ? cursor : undefined} aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M4 2l15 9-6.5 1.6L9.6 19z" /></svg>
              </span>
              <span className="lv-done" aria-hidden="true"><i><Check size={11} /></i>{lang === "en" ? s.ok.en : s.ok.es}</span>
            </div>
          );
        })}
      </div>
    </figure>
  );
}

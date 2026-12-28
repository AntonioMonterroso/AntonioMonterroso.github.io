"use client";

import { useEffect, useEffectEvent, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode, type Ref } from "react";
import { ArrowRight, Check, Moon, RotateCcw, ShoppingCart, Sun } from "lucide-react";
import { palettes, portada, type PaletteId } from "@/lib/site";
import { usePrefs, useT } from "@/components/prefs";
import { T } from "@/components/t";
import { PricingLink } from "@/components/pricing-link";
import { QuoteLink } from "@/components/quote-link";

type Fase = "fuera" | "papeles" | "orden";

const MOVER = "cubic-bezier(0.77, 0, 0.175, 1)";
const PRIMER_PEDIDO = 12;
const enTelefono = () => window.matchMedia("(max-width: 639px)").matches;
const conCalma = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const retraso = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function Papel({ i }: { i: number }) {
  const { es, en } = portada.papeles[i];
  const lineas = (l: string[]) => l.map((x) => <span key={x}>{x}</span>);
  return <div className={`hp-hoja hp-hoja-${i}`}><T es={lineas(es)} en={lineas(en)} /></div>;
}

function Hueco({ vacio, pagado, clase, nombre, children, ...resto }: { vacio: boolean; pagado?: boolean; clase: string; nombre: string; children: ReactNode; ref: Ref<HTMLButtonElement>; onClick: () => void }) {
  return (
    <button type="button" className={`hp-w ${clase}`} data-vacio={vacio ? "" : undefined} data-pagado={pagado ? "" : undefined} aria-label={nombre} title={nombre} {...resto}>
      {children}
    </button>
  );
}

export function HeroPapel() {
  const { palette, setPalette } = usePrefs();
  const t = useT();
  const [fase, setFase] = useState<Fase>("fuera");
  const [listos, setListos] = useState(0);
  const [frente, setFrente] = useState(0);
  const [pedidos, setPedidos] = useState(PRIMER_PEDIDO);
  const [cita, setCita] = useState(0);
  const [pagado, setPagado] = useState(false);
  const noche = palettes.find((p) => p.id === palette)?.tone === "dark";

  const escena = useRef<HTMLDivElement>(null);
  const botones = useRef<(HTMLButtonElement | null)[]>([]);
  const tarjetas = useRef<(HTMLDivElement | null)[]>([]);
  const relojes = useRef<number[]>([]);
  const alFrente = useRef(0);
  const quieto = useRef(false);
  const paletaDeDia = useRef<PaletteId>("eucalipto");
  const toque = useRef<{ i: number; x: number; y: number; dx: number; dy: number } | null>(null);

  const espera = (f: () => void, ms: number) => relojes.current.push(window.setTimeout(f, ms));
  const limpiar = () => {
    relojes.current.forEach(clearTimeout);
    relojes.current = [];
  };
  const soltarTodo = () =>
    tarjetas.current.forEach((c) => {
      c?.style.removeProperty("--dx");
      c?.style.removeProperty("--dy");
      c?.style.removeProperty("--g");
    });

  const traer = (i: number, lado = -1, desde = 0) => {
    const antes = alFrente.current;
    if (antes === i) return;
    alFrente.current = i;
    setFrente(i);
    const sale = tarjetas.current[antes];
    if (!sale || conCalma() || !enTelefono()) return;
    const fondo = (antes - i + 3) % 3;
    sale.animate(
      [
        { transform: `translateX(${desde}px) rotate(${desde / 28}deg)`, zIndex: 6, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
        { transform: `translateX(${lado * 72}%) rotate(${lado * 9}deg)`, zIndex: 6, offset: 0.48, easing: MOVER },
        { transform: `translateX(${lado * 70}%) rotate(${lado * 9}deg)`, zIndex: 0, offset: 0.5, easing: MOVER },
        { transform: `translateY(${fondo * 13}px) scale(${1 - fondo * 0.05})`, zIndex: 0 },
      ],
      { duration: 620 },
    );
  };

  const llegar = (i: number) => {
    if (i < 3 && enTelefono()) traer(i);
    setListos(i + 1);
    const boton = botones.current[i];
    const origen = enTelefono() ? escena.current : (tarjetas.current[i] ?? escena.current);
    if (!boton || !origen || conCalma()) return;
    const b = boton.getBoundingClientRect();
    const o = origen.getBoundingClientRect();
    const x = o.left + o.width / 2 - b.left - b.width / 2;
    const y = o.top + o.height / 2 - b.top - b.height / 2;
    const giro = i % 2 ? 9 : -9;
    boton.animate(
      [
        { transform: `translate(${x}px, ${y}px) rotate(${giro}deg) scale(1.7)`, opacity: 0, zIndex: 9 },
        { transform: `translate(${x * 0.86}px, ${y * 0.92}px) rotate(${giro}deg) scale(1.8)`, opacity: 1, zIndex: 9, offset: 0.24 },
        { transform: "none", opacity: 1, zIndex: 9 },
      ],
      { duration: 800, easing: MOVER },
    );
  };

  const accion = (i: number) => {
    if (i < 3 && enTelefono()) traer(i);
    if (i === 0) setPedidos((n) => n + 1);
    if (i === 1) setCita((c) => (c + 1) % portada.citas.length);
    if (i === 2) setPagado((p) => !p);
  };

  const ordenar = () => {
    limpiar();
    soltarTodo();
    setFase("orden");
    if (conCalma()) {
      setListos(4);
      return;
    }
    const paso = enTelefono() ? 780 : 130;
    [0, 1, 2, 3].forEach((i) => espera(() => llegar(i), i * paso));
    [0, 1, 2].forEach((i) =>
      espera(() => {
        if (!quieto.current) accion(i);
      }, paso * 3 + 1700 + i * 1700),
    );
  };

  const deshacer = () => {
    limpiar();
    soltarTodo();
    traer(0);
    setListos(0);
    setFase("papeles");
  };

  const tocar = (i: number) => {
    quieto.current = true;
    if (fase !== "orden") {
      ordenar();
      return;
    }
    if (listos <= i) return;
    if (i < 3) {
      accion(i);
      return;
    }
    const r = botones.current[3]?.getBoundingClientRect();
    if (!noche) paletaDeDia.current = palette;
    setPalette(noche ? paletaDeDia.current : "eucanoche", r && { x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };

  const arrancar = useEffectEvent(() => {
    if (conCalma()) {
      espera(ordenar, 0);
      return;
    }
    espera(() => setFase("papeles"), 500);
    espera(ordenar, 2300);
  });

  useEffect(() => {
    arrancar();
    const pendientes = relojes;
    return () => {
      pendientes.current.forEach(clearTimeout);
      pendientes.current = [];
    };
  }, []);

  const agarrar = (i: number, e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if (enTelefono() && i !== alFrente.current) return;
    const c = e.currentTarget;
    c.setPointerCapture(e.pointerId);
    const previo = (v: string) => parseFloat(c.style.getPropertyValue(v)) || 0;
    toque.current = { i, x: e.clientX - previo("--dx"), y: e.clientY - previo("--dy"), dx: 0, dy: 0 };
    c.dataset.jala = "";
  };
  const jalar = (e: PointerEvent<HTMLDivElement>) => {
    const q = toque.current;
    if (!q) return;
    q.dx = e.clientX - q.x;
    q.dy = e.clientY - q.y;
    e.currentTarget.style.setProperty("--dx", `${q.dx}px`);
    if (enTelefono()) e.currentTarget.style.setProperty("--g", `${q.dx / 28}deg`);
    else e.currentTarget.style.setProperty("--dy", `${q.dy}px`);
  };
  const soltar = (e: PointerEvent<HTMLDivElement>) => {
    const q = toque.current;
    toque.current = null;
    delete e.currentTarget.dataset.jala;
    if (!q || !enTelefono()) return;
    e.currentTarget.style.removeProperty("--dx");
    e.currentTarget.style.removeProperty("--g");
    if (Math.abs(q.dx) > 48 && fase === "orden" && listos === 4) {
      quieto.current = true;
      traer((q.i + 1) % 3, Math.sign(q.dx), q.dx);
    }
  };

  const sumados = pedidos - PRIMER_PEDIDO;
  const filas = [
    ...Array.from({ length: sumados }, (_, k) => ({ id: `n${k}`, ...portada.pedidosNuevos[k % portada.pedidosNuevos.length] })).reverse(),
    ...portada.pedidos.map((p, k) => ({ id: `b${k}`, ...p })),
  ].slice(0, 3);

  return (
    <section id="inicio" className="mo-sec mo-hero hp" aria-labelledby="hero-title" data-fase={fase} data-noche={noche ? "" : undefined}>
      <div className="hp-caja">
        <h1 id="hero-title" className="sr-only"><T es={portada.titulo.es} en={portada.titulo.en} /></h1>
        <div className="hp-titulo hero-fade" style={retraso(0)}>
          <span aria-hidden="true"><T es="Tu negocio" en="Your business" /></span>{" "}
          <span className="hp-j">
            <span aria-hidden="true"><T es="vende" en="sells" /></span>{" "}
            <Hueco ref={(el) => { botones.current[0] = el; }} vacio={listos <= 0} clase="hp-w-venta" nombre={t("Agregar un pedido", "Add an order")} onClick={() => tocar(0)}>
              <ShoppingCart aria-hidden="true" />
              <b key={pedidos} className={sumados ? "hp-sube" : undefined}>{pedidos}</b>
            </Hueco>
            <span aria-hidden="true">,</span>
          </span>{" "}
          <span className="hp-todo">
            <span className="hp-j">
              <span aria-hidden="true"><T es="agenda" en="books" /></span>{" "}
              <Hueco ref={(el) => { botones.current[1] = el; }} vacio={listos <= 1} clase="hp-w-cita" nombre={t("Pasar a la cita siguiente", "Go to the next booking")} onClick={() => tocar(1)}>
                <b key={cita} className="hp-sube">{portada.citas[cita].dia}</b>
              </Hueco>
            </span>{" "}
            <span aria-hidden="true"><T es="y" en="and" /></span>{" "}
            <span className="hp-j">
              <span aria-hidden="true"><T es="cobra" en="gets paid" /></span>{" "}
              <Hueco ref={(el) => { botones.current[2] = el; }} vacio={listos <= 2} clase="hp-w-cobro" nombre={pagado ? t("Volver a pendiente", "Mark as unpaid") : t("Marcar como pagado", "Mark as paid")} onClick={() => tocar(2)} pagado={pagado}>
                <b key={String(pagado)} className="hp-sube">{pagado ? <><Check aria-hidden="true" /><T es="Pagado" en="Paid" /></> : "Q\u00a045.00"}</b>
              </Hueco>
            </span>
          </span>{" "}
          <span className="hp-todo">
            <span className="hp-j" aria-hidden="true"><T es="hasta cuando" en="even while" /></span>{" "}
            <span className="hp-j">
              <span aria-hidden="true"><T es="duermes" en="you sleep" /></span>{" "}
              <Hueco ref={(el) => { botones.current[3] = el; }} vacio={listos <= 3} clase="hp-w-noche" nombre={noche ? t("Pasar a colores de día", "Switch to day colors") : t("Pasar a colores de noche", "Switch to night colors")} onClick={() => tocar(3)}>
                <i>{noche ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}</i>
              </Hueco>
            </span>
          </span>
        </div>

        <div className="hp-pie">
          <p className="hp-texto hero-fade" style={retraso(240)}><T es={portada.texto.es} en={portada.texto.en} /></p>
          <div className="hp-acciones hero-fade" style={retraso(320)}>
            <QuoteLink className="mo-btn mo-btn-solid">
              <T es="Cotizar mi proyecto" en="Quote my project" />
              <span className="mo-btn-round"><ArrowRight className="size-4" aria-hidden="true" /></span>
            </QuoteLink>
            <PricingLink tab="ejemplos" className="mo-btn mo-btn-line"><T es="Ver ejemplos" en="See examples" /></PricingLink>
          </div>
          <button
            type="button"
            className="hp-vuelta hero-fade"
            style={retraso(380)}
            onClick={() => { quieto.current = true; if (fase === "orden") deshacer(); else ordenar(); }}
          >
            <RotateCcw aria-hidden="true" />
            <span>{fase === "orden" ? <T es="Ver cómo estaba antes" en="See how it was before" /> : <T es="Darle su propia forma" en="Give it its own shape" />}</span>
          </button>
        </div>

        <div className="hp-escena" ref={escena} aria-hidden="true">
          <div className="hp-molde"><i /><i /></div>
          <div
            ref={(el) => { tarjetas.current[0] = el; }}
            className="hp-pl hp-pl-0"
            data-lista={listos > 0 ? "" : undefined}
            data-pos={(0 - frente + 3) % 3}
            onPointerDown={(e) => agarrar(0, e)}
            onPointerMove={jalar}
            onPointerUp={soltar}
            onPointerCancel={soltar}
          >
            <Papel i={0} />
            <div className="hp-ficha hp-ficha-bosque">
              <strong>{noche ? <T es="Pedidos de la noche" en="Tonight's orders" /> : <T es="Pedidos de hoy" en="Today's orders" />}</strong>
              {filas.map((f, k) => (
                <p key={f.id} className={k === 0 && sumados ? "hp-sube" : undefined}><span><T es={f.es} en={f.en} /></span><b><T es={f.dato.es} en={f.dato.en} /></b></p>
              ))}
            </div>
          </div>
          <div
            ref={(el) => { tarjetas.current[1] = el; }}
            className="hp-pl hp-pl-1"
            data-lista={listos > 1 ? "" : undefined}
            data-pos={(1 - frente + 3) % 3}
            onPointerDown={(e) => agarrar(1, e)}
            onPointerMove={jalar}
            onPointerUp={soltar}
            onPointerCancel={soltar}
          >
            <Papel i={1} />
            <div className="hp-ficha">
              <strong><T es="Citas" en="Bookings" /></strong>
              {portada.citas.map((c, k) => (
                <p key={c.dia} data-hoy={k === cita ? "" : undefined}><span><T es={c.es} en={c.en} /></span><b><T es={c.dato.es} en={c.dato.en} /></b></p>
              ))}
            </div>
          </div>
          <div
            ref={(el) => { tarjetas.current[2] = el; }}
            className="hp-pl hp-pl-2"
            data-lista={listos > 2 ? "" : undefined}
            data-pos={(2 - frente + 3) % 3}
            onPointerDown={(e) => agarrar(2, e)}
            onPointerMove={jalar}
            onPointerUp={soltar}
            onPointerCancel={soltar}
          >
            <Papel i={2} />
            <div className="hp-ficha hp-ficha-oro">
              <strong><T es="Por cobrar" en="To collect" /></strong>
              <span className="hp-monto">{pagado ? "Q\u00a0595.00" : "Q\u00a0640.00"}</span>
              <span>{pagado ? <T es="2 clientes" en="2 customers" /> : <T es="3 clientes" en="3 customers" />}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

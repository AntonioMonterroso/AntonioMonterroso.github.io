"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";

type Lugar = { derecha: boolean; arriba: boolean };

export function Lista({ id, valor, opciones, etiqueta, tono, alCambiar }: { id?: string; valor: number; opciones: string[]; etiqueta: string; tono: "oro" | "bosque" | "campo"; alCambiar: (i: number) => void }) {
  const base = useId();
  const caja = useRef<HTMLSpanElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const letras = useRef({ texto: "", hora: 0 });
  const [abierta, setAbierta] = useState(false);
  const [activa, setActiva] = useState(valor);
  const [lugar, setLugar] = useState<Lugar>({ derecha: false, arriba: false });

  useEffect(() => {
    if (!abierta) return;
    const fuera = (e: PointerEvent) => {
      if (!caja.current?.contains(e.target as Node)) setAbierta(false);
    };
    document.addEventListener("pointerdown", fuera);
    return () => document.removeEventListener("pointerdown", fuera);
  }, [abierta]);

  useEffect(() => {
    if (abierta) document.getElementById(`${base}-${activa}`)?.scrollIntoView({ block: "nearest" });
  }, [abierta, activa, base]);

  const abrir = () => {
    const r = boton.current?.getBoundingClientRect();
    if (r) {
      const alto = Math.min(opciones.length * 50 + 24, window.innerHeight * 0.6);
      const abajo = window.innerHeight - r.bottom;
      setLugar({ derecha: r.left + 352 > document.documentElement.clientWidth - 12 && r.right > 352, arriba: abajo < alto && r.top - 80 > abajo });
    }
    setActiva(valor);
    setAbierta(true);
  };
  const elegir = (i: number) => {
    setAbierta(false);
    if (i !== valor) alCambiar(i);
    boton.current?.focus({ preventScroll: true });
  };

  const alTeclear = (e: KeyboardEvent) => {
    const fin = opciones.length - 1;
    if (e.key === "Tab") return setAbierta(false);
    if (e.key === "Escape") {
      if (abierta) e.preventDefault();
      return setAbierta(false);
    }
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key) && !abierta) {
      e.preventDefault();
      return abrir();
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      return elegir(activa);
    }
    const saltos: Record<string, number> = { ArrowDown: Math.min(activa + 1, fin), ArrowUp: Math.max(activa - 1, 0), Home: 0, End: fin };
    if (abierta && e.key in saltos) {
      e.preventDefault();
      return setActiva(saltos[e.key]);
    }
    if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const l = letras.current;
      l.texto = (e.timeStamp - l.hora < 700 ? l.texto : "") + e.key.toLowerCase();
      l.hora = e.timeStamp;
      const i = opciones.findIndex((o) => o.toLowerCase().startsWith(l.texto));
      if (i < 0) return;
      if (!abierta) abrir();
      setActiva(i);
    }
  };

  return (
    <span className="ss-lista" data-tono={tono} data-abierta={abierta || undefined} ref={caja}>
      <button
        ref={boton}
        id={id}
        type="button"
        role="combobox"
        className="ss-lista-b"
        aria-haspopup="listbox"
        aria-expanded={abierta}
        aria-controls={`${base}-l`}
        aria-activedescendant={abierta ? `${base}-${activa}` : undefined}
        aria-label={`${etiqueta} ${opciones[valor]}`}
        title={etiqueta}
        onClick={() => (abierta ? setAbierta(false) : abrir())}
        onKeyDown={alTeclear}
      >
        <span key={valor} className="ss-nu">{opciones[valor]}</span>
        <ChevronDown aria-hidden="true" />
      </button>
      {abierta && (
        <span id={`${base}-l`} role="listbox" aria-label={etiqueta} className="ss-lista-p" data-derecha={lugar.derecha || undefined} data-arriba={lugar.arriba || undefined}>
          {opciones.map((o, i) => (
            <span key={o} id={`${base}-${i}`} role="option" aria-selected={i === valor} data-activa={i === activa || undefined} onPointerMove={() => setActiva(i)} onClick={() => elegir(i)}>
              <span>{o}</span>
              {i === valor && <Check aria-hidden="true" />}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}

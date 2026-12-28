"use client";

import type { CSSProperties } from "react";
import { useT } from "@/components/prefs";
import { useVista } from "@/components/sistema/vista";
import { sistema } from "@/lib/site";

export function Proceso() {
  const t = useT();
  const [ref, visto] = useVista<HTMLOListElement>();
  return (
    <section id="proceso" className="ss ss-proceso" aria-labelledby="proceso-title">
      <div className="ss-an">
        <h2 id="proceso-title">{t("De tu idea a tu sistema, paso a paso.", "From your idea to your system, step by step.")}</h2>
        <ol className="ss-esc" ref={ref} data-va={visto || undefined}>
          {sistema.pasos.map((p, i) => (
            <li key={p.titulo.es} className="ss-es" style={{ "--i": i } as CSSProperties}>
              <b aria-hidden="true">{i + 1}</b>
              <div><h3>{t(p.titulo.es, p.titulo.en)}</h3><p>{t(p.texto.es, p.texto.en)}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

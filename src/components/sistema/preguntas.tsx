"use client";

import { useState } from "react";
import { useT } from "@/components/prefs";
import { faqs } from "@/components/mosaico/faq";
import { PricingLink } from "@/components/pricing-link";

export function Preguntas() {
  const t = useT();
  const [abiertas, setAbiertas] = useState<number[]>([0]);
  const tocar = (i: number) => setAbiertas((l) => (l.includes(i) ? l.filter((x) => x !== i) : [...l, i]));
  return (
    <section id="preguntas" className="ss ss-preguntas" aria-labelledby="preguntas-title">
      <div className="ss-an ss-chat">
        <div>
          <h2 id="preguntas-title">{t("Lo que siempre nos preguntan.", "What people usually ask us.")}</h2>
          <PricingLink tab="propuesta" className="ss-b ss-linea">{t("Pedir una propuesta", "Ask for a proposal")}</PricingLink>
        </div>
        <div className="ss-cq">
          {faqs.map((f, i) => {
            const on = abiertas.includes(i);
            return (
              <div key={f.q.es} data-on={on || undefined}>
                <h3><button type="button" id={`faq-b-${i}`} aria-expanded={on} aria-controls={`faq-${i}`} title={on ? t("Ocultar la respuesta", "Hide the answer") : t("Ver la respuesta", "See the answer")} onClick={() => tocar(i)}>{t(f.q.es, f.q.en)}</button></h3>
                <div className="ss-re" id={`faq-${i}`} role="region" aria-labelledby={`faq-b-${i}`}><div><p>{t(f.a.es, f.a.en)}</p></div></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

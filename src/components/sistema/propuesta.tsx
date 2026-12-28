"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { usePrefs, useT } from "@/components/prefs";
import { DEFAULT_PAGE, fetchPricing, type Page } from "@/lib/pricing";
import type { PricingTab } from "@/lib/pricing-nav";
import { sistema } from "@/lib/site";

function Elige({ valor, opciones, etiqueta, fuerte, alCambiar }: { valor: number; opciones: string[]; etiqueta: string; fuerte?: boolean; alCambiar: (i: number) => void }) {
  return (
    <span className="ss-el" data-fuerte={fuerte || undefined}>
      <span key={valor} className="ss-nu">{opciones[valor]}</span>
      <ChevronDown aria-hidden="true" />
      <select aria-label={etiqueta} title={etiqueta} value={valor} onChange={(e) => alCambiar(Number(e.target.value))}>
        {opciones.map((o, i) => <option key={o} value={i}>{o}</option>)}
      </select>
    </span>
  );
}

export function Propuesta() {
  const t = useT();
  const { requestQuote, setQuoteNote, projectType, setProjectType } = usePrefs();
  const [tab, setTab] = useState<PricingTab>("propuesta");
  const [negocio, setNegocio] = useState(0);
  const [ejemplo, setEjemplo] = useState(0);
  const [page, setPage] = useState<Page>(DEFAULT_PAGE);

  useEffect(() => {
    let vivo = true;
    void fetchPricing().then((d) => {
      if (vivo && d?.page) setPage({ ...DEFAULT_PAGE, ...d.page });
    });
    const alTab = (e: Event) => setTab((e as CustomEvent<PricingTab>).detail);
    window.addEventListener("mds-pricing", alTab);
    return () => {
      vivo = false;
      window.removeEventListener("mds-pricing", alTab);
    };
  }, []);

  const que = Math.max(0, sistema.necesidades.findIndex((x) => x.id === projectType));
  const necesidad = sistema.necesidades[que];
  const quien = sistema.negocios[negocio];
  const ejemplos = page.examples;
  const ei = Math.min(ejemplo, ejemplos.length - 1);
  const ej = ejemplos[ei];

  const pedir = () => {
    setQuoteNote(t(`Tengo ${quien.es} y necesito ${necesidad.es}.`, `I have ${quien.en} and I need ${necesidad.en}.`));
    requestQuote();
  };
  const pedirEjemplo = () => {
    setQuoteNote(t(`Vi el ejemplo «${ej.sector}» y quiero algo así.`, `I saw the “${ej.sector}” example and want something like it.`));
    requestQuote();
  };

  const tabs: { id: PricingTab; txt: string }[] = [
    { id: "propuesta", txt: t("Mi propuesta", "My proposal") },
    { id: "ejemplos", txt: t("Ejemplos", "Examples") },
  ];

  return (
    <section id="precios" className="ss ss-propuestas" aria-labelledby="precios-title">
      <div className="ss-an">
        <h2 id="precios-title" className="sr-only">{t("Propuestas", "Proposals")}</h2>
        <div className="ss-tabs" role="tablist" aria-label={t("Propuestas", "Proposals")}>
          {tabs.map((x) => <button key={x.id} id={`tab-${x.id}`} type="button" role="tab" aria-selected={tab === x.id} aria-controls="propuesta-panel" onClick={() => setTab(x.id)}>{x.txt}</button>)}
        </div>
        <div id="propuesta-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab} className="ss-nu">
          {tab === "ejemplos" && ej ? (
            <>
              <p className="ss-fr">{t("Muéstrame", "Show me")} <Elige valor={ei} opciones={ejemplos.map((e) => e.sector)} etiqueta={t("Elige un ejemplo", "Pick an example")} alCambiar={setEjemplo} /></p>
              <div className="ss-ad" key={ej.sector}>
                <div><h3>{t("Antes", "Before")}</h3><p>{ej.problem}</p></div>
                <div><h3>{t("Con un sistema", "With a system")}</h3><p>{ej.solution}</p></div>
              </div>
              <button type="button" className="ss-b" onClick={pedirEjemplo}>{t("Quiero algo así", "I want something like this")} <ArrowRight aria-hidden="true" /></button>
            </>
          ) : (
            <>
              <p className="ss-fr">
                {t("Tengo", "I have")} <Elige valor={negocio} opciones={sistema.negocios.map((x) => t(x.es, x.en))} etiqueta={t("¿A qué se dedica tu negocio?", "What does your business do?")} alCambiar={setNegocio} />{" "}
                {t("y necesito", "and I need")} <Elige valor={que} fuerte opciones={sistema.necesidades.map((x) => t(x.es, x.en))} etiqueta={t("¿Qué necesitas?", "What do you need?")} alCambiar={(i) => setProjectType(sistema.necesidades[i].id)} />
              </p>
              <div className="ss-res">
                <div aria-live="polite">{t("Te proponemos", "We suggest")}<strong key={que} className="ss-nu">{t(necesidad.propuesta.es, necesidad.propuesta.en)}</strong></div>
                <button type="button" className="ss-b" onClick={pedir}>{t("Pedir esta propuesta", "Ask for this proposal")} <ArrowRight aria-hidden="true" /></button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { usePrefs } from "@/components/prefs";
import { Split } from "@/components/split";
import { SectionHead } from "@/components/mosaico/section-head";
import { PricingLink } from "@/components/pricing-link";

export const faqs = [
  {
    q: { es: "¿Cuánto cuesta una página o un sistema?", en: "How much does a site or system cost?" },
    a: { es: "Depende de lo que necesites. Cuéntanos tu idea y te enviamos una propuesta por escrito con el precio, sin compromiso.", en: "It depends on what you need. Tell us your idea and we'll send a written proposal with the price, no strings attached." },
  },
  {
    q: { es: "¿Cuánto tarda?", en: "How long does it take?" },
    a: { es: "Te lo decimos por escrito en la cotización, junto con qué incluye y qué no, según el tamaño del proyecto.", en: "We put it in writing in the quote, along with what's included and what isn't, based on the size of the project." },
  },
  {
    q: { es: "Ya trabajo en Excel. ¿Tengo que dejarlo?", en: "I already work in Excel. Do I have to drop it?" },
    a: { es: "No. Si tu empresa vive en Excel, lo automatizamos: macros, formularios y reportes que se arman solos.", en: "No. If your company runs on Excel, we automate it: macros, forms and reports that build themselves." },
  },
  {
    q: { es: "¿Se ve bien en el celular?", en: "Does it look good on a phone?" },
    a: { es: "Sí. Todo lo diseñamos para celular, tablet y computadora, y lo pruebas en tus propios aparatos.", en: "Yes. Everything is designed for phone, tablet and desktop, and you test it on your own devices." },
  },
  {
    q: { es: "¿Puedo usar mis colores y mi logo?", en: "Can I use my own colors and logo?" },
    a: { es: "Siempre. Nada sale de una plantilla: el diseño parte de tu marca desde el primer boceto.", en: "Always. Nothing comes from a template: the design starts from your brand on the first sketch." },
  },
  {
    q: { es: "¿Qué pasa después de entregar?", en: "What happens after launch?" },
    a: { es: "Te enseñamos a usarlo y seguimos a la mano para ajustes y mejoras. El sistema crece con tu negocio.", en: "We show you how to use it and stay close for tweaks and improvements. The system grows with your business." },
  },
  {
    q: { es: "¿Los datos son míos?", en: "Is the data mine?" },
    a: { es: "Sí. Cada cliente tiene su propia instalación y su propia base de datos, sin mezclarse con nadie más.", en: "Yes. Each client has their own install and their own database, never mixed with anyone else's." },
  },
  {
    q: { es: "¿Trabajan con clientes fuera de Guatemala?", en: "Do you work with clients outside Guatemala?" },
    a: { es: "Sí. Estamos en Guatemala y trabajamos con clientes de cualquier país.", en: "Yes. We're based in Guatemala and work with clients anywhere." },
  },
];

export function MosaicoFaq() {
  const { lang } = usePrefs();
  const [open, setOpen] = useState<number | null>(0);
  const tr = (o: { es: string; en: string }) => (lang === "en" ? o.en : o.es);
  return (
    <section id="preguntas" className="mo-sec mo-unband" aria-labelledby="preguntas-title">
      <div className="mo-grid">
        <SectionHead
          id="preguntas-title"
          kicker={lang === "en" ? "Questions" : "Preguntas"}
          title={<Split text={lang === "en" ? "What people usually ask us." : "Lo que siempre nos preguntan."} mark={lang === "en" ? "ask" : "preguntan"} />}
          aside={
            <PricingLink tab="propuesta" className="mo-btn mo-btn-line">
              {lang === "en" ? "Ask for a proposal" : "Pedir una propuesta"}
            </PricingLink>
          }
        />
        <div className="mo-s-12 mo-faq">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q.es} className="mo-tile mo-faq-item" data-open={on || undefined} data-reveal style={{ ["--d" as string]: `${(i % 2) * 60}ms` }}>
                <h3 className="mo-faq-q">
                  <button type="button" aria-expanded={on} aria-controls={`faq-${i}`} id={`faq-b-${i}`} onClick={() => setOpen(on ? null : i)}>
                    <span>{tr(f.q)}</span>
                    <Plus className="mo-faq-icon size-5" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-${i}`} role="region" aria-labelledby={`faq-b-${i}`} className="mo-faq-a">
                  <div><p>{tr(f.a)}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

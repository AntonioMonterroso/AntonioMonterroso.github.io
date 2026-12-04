import { ArrowRight } from "lucide-react";
import { T } from "@/components/t";
import { CtaPicker } from "@/components/mosaico/cta-picker";
import { PricingLink } from "@/components/pricing-link";
import { QuoteLink } from "@/components/quote-link";
import { Vitrina } from "@/components/mosaico/vitrina";
import { basePath } from "@/lib/site";

/** Subrayado a mano bajo «plantilla», se dibuja al cargar. */
function Scribble() {
  return (
    <svg className="mo-scribble" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
      <path d="M4 16 C 60 6, 120 4, 180 10 S 270 18, 296 8" pathLength={1} />
    </svg>
  );
}

export function MosaicoHero() {
  return (
    <section id="inicio" className="mo-sec mo-hero" aria-labelledby="hero-title">
      <div className="mo-grid">
        <div className="mo-tile mo-t-title mo-hero-dark">
          <span className="mo-glyph mo-glyph-m" aria-hidden="true"><img src={`${basePath}/images/logo-m.png`} width={480} height={387} alt="" /></span>
          <p className="mo-kicker hero-fade" style={{ ["--d" as string]: "0ms" }}>
            <span className="mo-dot" aria-hidden="true" />
            <T es="Estudio de desarrollo · Guatemala" en="Development studio · Guatemala" />
          </p>
          <h1 id="hero-title" className="mo-h1">
            <span className="sr-only"><T es="Tu negocio no cabe en una plantilla." en="Your business won't fit in a template." /></span>
            <span className="mo-h1-wide" aria-hidden="true">
              <span className="hero-line"><span><T es="Tu negocio no cabe" en="Your business won't fit" /></span></span>
              <span className="hero-line"><span><T es={<>en una <em className="mo-mark">plantilla<Scribble />.</em></>} en={<>in a <em className="mo-mark">template<Scribble />.</em></>} /></span></span>
            </span>
            <span className="mo-h1-narrow" aria-hidden="true">
              <span className="hero-line"><span><T es="Tu negocio" en="Your business" /></span></span>
              <span className="hero-line"><span><T es="no cabe en una" en="won't fit in a" /></span></span>
              <span className="hero-line"><span><T es={<em className="mo-mark">plantilla<Scribble />.</em>} en={<em className="mo-mark">template<Scribble />.</em>} /></span></span>
            </span>
          </h1>
          <div className="mo-hero-foot">
            <div className="mo-hero-copy">
            <p className="mo-lead hero-fade" style={{ ["--d" as string]: "240ms" }}>
              <T
                es="Diseñamos y programamos páginas web, paneles, Excel automatizado y ERP con tu color, tu logo y tu forma de trabajar."
                en="We design and build websites, admin panels, automated Excel and ERP in your colors, with your logo and your way of working."
              />
            </p>
            <ul className="mo-chips hero-fade" style={{ ["--d" as string]: "300ms" }}>
              <li><T es="Sin plantillas" en="No templates" /></li>
              <li><T es="Con tu marca" en="Your brand" /></li>
              <li><T es="En el celular" en="Mobile-first" /></li>
              <li><T es="Español / inglés" en="Spanish / English" /></li>
            </ul>
            </div>
            <div className="mo-actions hero-fade" style={{ ["--d" as string]: "320ms" }}>
              <QuoteLink className="mo-btn mo-btn-solid">
                <T es="Cotizar mi proyecto" en="Quote my project" />
                <span className="mo-btn-round"><ArrowRight className="size-4" aria-hidden="true" /></span>
              </QuoteLink>
              <PricingLink tab="ejemplos" className="mo-btn mo-btn-line">
                <T es="Ver ejemplos" en="See examples" />
              </PricingLink>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export function MosaicoVitrina() {
  return (
    <section className="mo-sec mo-band mo-band-full" aria-label="Lo que hacemos">
      <div className="mo-grid">
        <div className="mo-tile mo-t-vitrina hero-fade" style={{ ["--d" as string]: "380ms" }}>
          <Vitrina />
        </div>

        <div className="mo-tile mo-t-cta mo-accent" data-reveal>
          <div>
            <h2 className="mo-h3"><T es="Hagamos realidad tu idea." en="Let's make your idea real." /></h2>
            <p><T es="Elige qué necesitas y te preparamos una propuesta." en="Pick what you need and we'll prepare a proposal." /></p>
          </div>
          <CtaPicker />
        </div>
      </div>
    </section>
  );
}

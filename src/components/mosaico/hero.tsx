import { ArrowRight, ArrowUpRight } from "lucide-react";
import { T } from "@/components/t";
import { CodeWindow } from "@/components/code-window";
import { ProjectPicker } from "@/components/project-picker";
import { PricingLink } from "@/components/pricing-link";
import { QuoteLink } from "@/components/quote-link";
import { ServiceArt } from "@/components/service-art";
import { services } from "@/components/services";
import { atitlanMuelle } from "@/lib/images";

const short = [
  { es: "Que explican lo que haces y te traen mensajes.", en: "That explain what you do and bring you messages." },
  { es: "Ventas, clientes y pagos en un solo lugar.", en: "Sales, clients and payments in one place." },
  { es: "Tu Excel de siempre, trabajando solo.", en: "Your usual Excel, running itself." },
  { es: "Toda tu empresa conectada.", en: "Your whole company, connected." },
];

export function MosaicoHero() {
  return (
    <section id="inicio" className="mo-sec mo-hero" aria-labelledby="hero-title">
      <div className="mo-grid">
        <div className="mo-tile mo-t-title" data-spot>
          <p className="mo-kicker hero-fade" style={{ ["--d" as string]: "0ms" }}>
            <span className="mo-dot" aria-hidden="true" />
            <T es="Estudio de desarrollo · Guatemala" en="Development studio · Guatemala" />
          </p>
          <h1 id="hero-title" className="mo-h1">
            <span className="hero-line"><span><T es="Tu negocio" en="Your business" /></span></span>
            <span className="hero-line"><span><T es="no cabe en" en="won't fit in" /></span></span>
            <span className="hero-line"><span><T es={<>una <em>plantilla.</em></>} en={<>a <em>template.</em></>} /></span></span>
          </h1>
          <p className="mo-lead hero-fade" style={{ ["--d" as string]: "260ms" }}>
            <T
              es="Diseñamos y programamos páginas web, paneles, Excel automatizado y ERP con tu color, tu logo y tu forma de trabajar."
              en="We design and build websites, admin panels, automated Excel and ERP in your colors, with your logo and your way of working."
            />
          </p>
          <div className="mo-actions hero-fade" style={{ ["--d" as string]: "340ms" }}>
            <QuoteLink className="mo-btn mo-btn-solid">
              <T es="Cotizar mi proyecto" en="Quote my project" />
              <span className="mo-btn-round"><ArrowRight className="size-4" aria-hidden="true" /></span>
            </QuoteLink>
            <PricingLink tab="precios" className="mo-btn mo-btn-line">
              <T es="Ver precios" en="See prices" />
            </PricingLink>
          </div>
        </div>

        <figure className="mo-tile mo-t-photo">
          <picture>
            <source media="(max-width: 767px)" srcSet={atitlanMuelle.mobile} />
            <img src={atitlanMuelle.src} width={atitlanMuelle.width} height={atitlanMuelle.height} alt="Muelle en el Lago de Atitlán al atardecer" fetchPriority="high" />
          </picture>
          <figcaption className="mo-badge"><T es="Hecho en Guatemala" en="Made in Guatemala" /></figcaption>
        </figure>

        <div className="mo-t-code code-enter" style={{ ["--d" as string]: "380ms" }}>
          <CodeWindow />
        </div>

        {services.map((s, i) => (
          <a key={s.n} href="#servicios" className="mo-tile mo-t-mini mo-art-host" data-reveal data-spot style={{ ["--d" as string]: `${i * 60}ms` }}>
            <span className="mo-mini-top">
              <span className="mo-num">{s.n}</span>
              <ArrowUpRight className="mo-arrow size-[1.1rem]" aria-hidden="true" />
            </span>
            <ServiceArt kind={s.art} />
            <span className="mo-mini-title"><T es={s.title.es.replace(" y landing pages", "").replace(" a la medida", "")} en={s.title.en.replace(" and landing pages", "").replace("Custom ", "")} /></span>
            <span className="mo-mini-body"><T es={short[i].es} en={short[i].en} /></span>
          </a>
        ))}

        <div className="mo-tile mo-t-cta mo-accent" data-reveal>
          <div>
            <h2 className="mo-h3"><T es="Hagamos realidad tu idea." en="Let's make your idea real." /></h2>
            <p><T es="Elige qué necesitas y te preparamos una propuesta." en="Pick what you need and we'll prepare a proposal." /></p>
          </div>
          <ProjectPicker />
        </div>
      </div>
    </section>
  );
}

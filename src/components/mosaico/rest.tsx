import Image from "next/image";
import { ArrowRight, ArrowUpRight, Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { T } from "@/components/t";
import { Split } from "@/components/split";
import { PaletteSwitcher } from "@/components/palette-switcher";
import { PricingSection } from "@/components/pricing-section";
import { PricingLink } from "@/components/pricing-link";
import { ContactForm } from "@/components/contact-form";
import { steps } from "@/components/process";
import { values } from "@/components/values";
import { atitlanMuelle, bocetoAcuarela, laptopEntrega } from "@/lib/images";
import { site, whatsappLink } from "@/lib/site";

export function MosaicoColors() {
  return (
    <section className="mo-sec" aria-labelledby="demo-title">
      <div className="mo-grid">
        <div className="mo-tile mo-s-12 mo-colors" data-spot>
          <div>
            <p className="mo-kicker" data-reveal><T es="Pruébalo aquí mismo" en="Try it right here" /></p>
            <h2 id="demo-title" className="mo-h3" data-reveal="lines">
              <T es={<Split text="Cambia los colores de esta página." mark="colores" />} en={<Split text="Change this page's colors." mark="colors" />} />
            </h2>
            <p className="mo-muted" data-reveal style={{ ["--d" as string]: "120ms" }}>
              <T
                es="Fondos, bloques, botones y textos. Con tu sistema pasa lo mismo: se viste con tu marca desde el primer boceto."
                en="Backgrounds, blocks, buttons and text. Your system works the same way: it wears your brand from the first sketch."
              />
            </p>
          </div>
          <PaletteSwitcher size="lg" className="mo-colors-list" />
        </div>
      </div>
    </section>
  );
}

export function MosaicoProcess() {
  return (
    <section id="proceso" className="mo-sec" aria-labelledby="proceso-title">
      <div className="mo-grid">
        <div className="mo-tile mo-s-5 mo-proc-intro" data-spot>
          <p className="mo-kicker" data-reveal><T es="Cómo trabajamos" en="How we work" /></p>
          <h2 id="proceso-title" className="mo-h2 mo-h2-sm" data-reveal="lines">
            <T es={<Split text="Todo empieza con un boceto a mano." mark="mano" />} en={<Split text="Everything starts with a hand sketch." mark="sketch" />} />
          </h2>
          <p className="mo-muted" data-reveal style={{ ["--d" as string]: "120ms" }}>
            <T
              es="Antes de programar, dibujamos. Corregir un papel sale mucho más barato que corregir un sistema, y así ves tu proyecto desde el primer día."
              en="Before we code, we draw. Fixing paper is far cheaper than fixing software, and you get to see your project from day one."
            />
          </p>
          <figure className="mo-proc-photo">
            <Image src={bocetoAcuarela.src} width={bocetoAcuarela.width} height={bocetoAcuarela.height} alt="Bocetos a mano de tres pantallas de una página web, pintados con acuarela" sizes="(min-width: 1024px) 40vw, 100vw" />
            <figcaption><T es="Así se ve un proyecto el primer día." en="This is what a project looks like on day one." /></figcaption>
          </figure>
        </div>
        <ol className="mo-s-7 mo-steps">
          {steps.map((s, i) => (
            <li key={s.title.es} className={`mo-tile mo-step ${s.highlight ? "mo-accent" : ""}`} data-reveal data-spot data-tilt style={{ ["--d" as string]: `${i * 60}ms` }}>
              <span className="mo-step-n">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="mo-h4"><T es={s.title.es} en={s.title.en} /></h3>
                <p><T es={s.body.es} en={s.body.en} /></p>
              </div>
            </li>
          ))}
          <li className="mo-step-cta" data-reveal>
            <PricingLink tab="precios" className="mo-btn mo-btn-solid">
              <T es="Ver los precios" en="See the prices" />
              <span className="mo-btn-round"><ArrowRight className="size-4" aria-hidden="true" /></span>
            </PricingLink>
          </li>
        </ol>
      </div>
    </section>
  );
}

export function MosaicoPricing() {
  return (
    <div className="mo-sec mo-pricing-wrap">
      <div className="mo-grid">
        <div className="mo-tile mo-s-12 mo-pricing">
          <PricingSection />
        </div>
      </div>
    </div>
  );
}

export function MosaicoValues() {
  return (
    <section id="estudio" className="mo-sec" aria-labelledby="estudio-title">
      <div className="mo-grid">
        <div className="mo-tile mo-s-4 mo-val-head mo-inverse" data-spot>
          <p className="mo-kicker" data-reveal><T es="El estudio" en="The studio" /></p>
          <h2 id="estudio-title" className="mo-h2 mo-h2-sm" data-reveal="lines">
            <T es={<Split text="Lo que no cambia de un proyecto a otro." mark="cambia" />} en={<Split text="What stays the same on every project." mark="same" />} />
          </h2>
        </div>
        <figure className="mo-tile mo-s-4 mo-val-photo">
          <Image src={laptopEntrega.src} width={laptopEntrega.width} height={laptopEntrega.height} alt="Laptop abierta sobre una mesa de madera mostrando una página web, junto a una planta" sizes="(min-width: 1024px) 33vw, 100vw" />
        </figure>
        {values.map((v, i) => (
          <article key={v.title.es} className={`mo-tile mo-val ${i === 0 ? "mo-s-4 mo-accent" : "mo-s-3"}`} data-reveal data-spot data-tilt style={{ ["--d" as string]: `${i * 50}ms` }}>
            <h3 className="mo-h4"><T es={v.title.es} en={v.title.en} /></h3>
            <p><T es={v.body.es} en={v.body.en} /></p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function MosaicoContact() {
  return (
    <section id="contacto" className="mo-sec" aria-labelledby="contacto-title">
      <div className="mo-grid">
        <div className="mo-s-5 mo-ct-side">
          <div className="mo-tile mo-ct-head mo-inverse" data-spot>
            <p className="mo-kicker" data-reveal><T es="Contacto" en="Contact" /></p>
            <h2 id="contacto-title" className="mo-h2 mo-h2-sm" data-reveal="lines">
              <T es={<Split text="Cuéntanos qué necesitas." mark="necesitas" />} en={<Split text="Tell us what you need." mark="need" />} />
            </h2>
            <p className="mo-muted" data-reveal style={{ ["--d" as string]: "120ms" }}>
              <T es="Te respondemos con preguntas concretas y, cuando toca, con una cotización por escrito." en="We'll reply with specific questions and, when it's time, a written quote." />
            </p>
          </div>
          <a className="mo-tile mo-ct-row" href={whatsappLink()} target="_blank" rel="noreferrer" data-spot>
            <span className="mo-ct-ico mo-accent"><MessageCircle className="size-5" aria-hidden="true" /></span>
            <span><small>WhatsApp</small><b><T es="Escríbenos por WhatsApp" en="Message us on WhatsApp" /></b></span>
            <ArrowUpRight className="mo-arrow size-5" aria-hidden="true" />
          </a>
          <a className="mo-tile mo-ct-row" href={`mailto:${site.email}`} data-spot>
            <span className="mo-ct-ico"><Mail className="size-5" aria-hidden="true" /></span>
            <span><small><T es="Correo" en="Email" /></small><b className="break-all">{site.email}</b></span>
            <ArrowUpRight className="mo-arrow size-5" aria-hidden="true" />
          </a>
          <figure className="mo-tile mo-ct-place">
            <img src={atitlanMuelle.mobile} alt="Muelle en el Lago de Atitlán al atardecer" loading="lazy" />
            <figcaption>
              <span className="mo-ct-ico"><MapPin className="size-5" aria-hidden="true" /></span>
              <span><small><T es="Hecho en" en="Made in" /></small><b><T es={site.location.es} en={site.location.en} /></b></span>
            </figcaption>
          </figure>
          {site.hours ? (
            <div className="mo-tile mo-ct-row">
              <span className="mo-ct-ico"><Clock className="size-5" aria-hidden="true" /></span>
              <span><small><T es="Horario" en="Hours" /></small><b><T es={site.hours.es} en={site.hours.en} /></b></span>
            </div>
          ) : null}
        </div>
        <div className="mo-tile mo-s-7 mo-ct-form" data-reveal style={{ ["--d" as string]: "80ms" }}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

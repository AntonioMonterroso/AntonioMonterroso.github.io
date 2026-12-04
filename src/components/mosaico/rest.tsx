import Image from "next/image";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { T } from "@/components/t";
import { Split } from "@/components/split";
import { PricingSection } from "@/components/pricing-section";
import { ContactForm } from "@/components/contact-form";
import { ProcessShow } from "@/components/mosaico/process-show";
import { values } from "@/components/values";
import { SectionHead } from "@/components/mosaico/section-head";
import { laptopEntrega } from "@/lib/images";
import { site, whatsappLink } from "@/lib/site";

export function MosaicoProcess() {
  return (
    <section id="proceso" className="mo-sec mo-band" aria-labelledby="proceso-title">
      <div className="mo-grid">
        <SectionHead
          id="proceso-title"
          kicker={<T es="Cómo trabajamos" en="How we work" />}
          title={<T es={<Split text="De tu idea a tu sistema, paso a paso." mark="paso" />} en={<Split text="From your idea to your system, step by step." mark="step" />} />}
        />
        <ProcessShow />
      </div>
    </section>
  );
}

export function MosaicoPricing() {
  return (
    <div className="mo-sec mo-pricing-wrap mo-unband">
      <div className="mo-grid">
        <SectionHead
          kicker={<T es="Propuestas" en="Proposals" />}
          title={<T es={<Split text="Elige con calma. Te proponemos lo que te convenga." mark="calma" />} en={<Split text="Take your time. We'll propose what suits you." mark="time" />} />}
          aside={
            <p className="mo-lead">
              <T
                es="Cuéntanos de tu negocio y te preparamos una propuesta, o mira ejemplos de problemas que ya resolvemos. Sin compromiso."
                en="Tell us about your business and we'll prepare a proposal, or browse problems we've already solved. No strings attached."
              />
            </p>
          }
        />
        <div className="mo-tile mo-s-12 mo-pricing">
          <PricingSection />
        </div>
      </div>
    </div>
  );
}

export function MosaicoValues() {
  return (
    <section id="estudio" className="mo-sec mo-band mo-band-cont" aria-labelledby="estudio-title">
      <div className="mo-grid">
        <SectionHead
          id="estudio-title"
          kicker={<T es="El estudio" en="The studio" />}
          title={<T es={<Split text="Lo que no cambia de un proyecto a otro." mark="cambia" />} en={<Split text="What stays the same on every project." mark="same" />} />}
        />
        <figure className="mo-tile mo-val-photo">
          <Image src={laptopEntrega.src} width={laptopEntrega.width} height={laptopEntrega.height} alt="Laptop abierta sobre una mesa de madera mostrando una página web, junto a una planta" sizes="(min-width: 1024px) 33vw, 100vw" />
        </figure>
        {values.map((v, i) => (
          <article
            key={v.title.es}
            className={`mo-tile mo-val ${i === values.length - 1 ? "mo-val-last mo-accent" : ""} ${i === 0 ? "mo-inverse" : ""}`}
            data-reveal
            data-spot
            data-tilt
            style={{ ["--d" as string]: `${i * 50}ms` }}
          >
            <span className="mo-num">{String(i + 1).padStart(2, "0")}</span>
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
        <SectionHead
          id="contacto-title"
          kicker={<T es="Contacto" en="Contact" />}
          title={<T es={<Split text="Cuéntanos qué necesitas." mark="necesitas" />} en={<Split text="Tell us what you need." mark="need" />} />}
          aside={
            <p className="mo-lead">
              <T es="Te respondemos con preguntas concretas y, cuando toca, con una cotización por escrito." en="We'll reply with specific questions and, when it's time, a written quote." />
            </p>
          }
        />
        <div className="mo-s-4 mo-ct-side">
          <a className="mo-tile mo-ct-row mo-inverse" href={whatsappLink()} target="_blank" rel="noreferrer" data-spot>
            <span className="mo-ct-ico mo-accent"><MessageCircle className="size-5" aria-hidden="true" /></span>
            <span><small>WhatsApp</small><b><T es="Escríbenos por WhatsApp" en="Message us on WhatsApp" /></b></span>
            <ArrowUpRight className="mo-arrow size-5" aria-hidden="true" />
          </a>
          <a className="mo-tile mo-ct-row" href={`mailto:${site.email}`} data-spot>
            <span className="mo-ct-ico"><Mail className="size-5" aria-hidden="true" /></span>
            <span><small><T es="Correo" en="Email" /></small><b className="break-all">{site.email}</b></span>
            <ArrowUpRight className="mo-arrow size-5" aria-hidden="true" />
          </a>
          {site.hours ? (
            <div className="mo-tile mo-ct-row">
              <span className="mo-ct-ico"><Clock className="size-5" aria-hidden="true" /></span>
              <span><small><T es="Horario" en="Hours" /></small><b><T es={site.hours.es} en={site.hours.en} /></b></span>
            </div>
          ) : null}
          <div className="mo-tile mo-ct-row">
            <span className="mo-ct-ico"><MapPin className="size-5" aria-hidden="true" /></span>
            <span><small><T es="Dónde" en="Where" /></small><b><T es={site.location.es} en={site.location.en} /></b></span>
          </div>
        </div>
        <div className="mo-tile mo-s-8 mo-ct-form" data-reveal style={{ ["--d" as string]: "80ms" }}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

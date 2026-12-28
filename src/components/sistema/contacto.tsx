"use client";

import { Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { useT } from "@/components/prefs";
import { site, whatsappLink } from "@/lib/site";

export function Contacto() {
  const t = useT();
  return (
    <section id="contacto" className="ss ss-contacto" aria-labelledby="contacto-title">
      <div className="ss-an ss-con">
        <div>
          <h2 id="contacto-title">{t("Cuéntanos qué necesitas.", "Tell us what you need.")}</h2>
          <p className="ss-lead">{t("Te respondemos con preguntas concretas y, cuando toca, con una cotización por escrito.", "We'll reply with specific questions and, when it's time, a written quote.")}</p>
          <ul className="ss-dir">
            <li><a href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" />{t("Escríbenos por WhatsApp", "Message us on WhatsApp")}</a></li>
            <li><a href={`mailto:${site.email}`}><Mail aria-hidden="true" /><span>{site.email}</span></a></li>
          </ul>
          {site.hours ? <p>{t(site.hours.es, site.hours.en)}</p> : null}
          <p>{t(site.location.es, site.location.en)}</p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

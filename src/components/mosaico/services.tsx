import Image from "next/image";
import { T } from "@/components/t";
import { Split } from "@/components/split";
import { ServiceArt } from "@/components/service-art";
import { services } from "@/components/services";
import { sistemasIsometrico } from "@/lib/images";

const span = ["mo-s-7 mo-inverse", "mo-s-5", "mo-s-5 mo-accent", "mo-s-7"];

export function MosaicoServices() {
  return (
    <section id="servicios" className="mo-sec" aria-labelledby="servicios-title">
      <div className="mo-grid">
        <header className="mo-head mo-s-12">
          <p className="mo-kicker" data-reveal><T es="Qué hacemos" en="What we do" /></p>
          <h2 id="servicios-title" className="mo-h2" data-reveal="lines">
            <T
              es={<Split text="Una página web tiene que verse bien. Y también trabajar." mark="bien" />}
              en={<Split text="A website has to look good. And it has to work, too." mark="good" />}
            />
          </h2>
          <p className="mo-lead" data-reveal style={{ ["--d" as string]: "120ms" }}>
            <T
              es="El diseño es lo primero que ve tu cliente, y sí importa: de eso depende que confíe en ti. Detrás, la misma página puede cobrar, agendar, llevar tu inventario y ahorrarte horas de Excel."
              en="Design is the first thing your customer sees, and it matters: it decides whether they trust you. Behind it, the same site can take payments, book appointments, track inventory and save you hours of Excel."
            />
          </p>
        </header>

        {services.map((s, i) => (
          <article key={s.n} className={`mo-tile mo-svc ${span[i]} mo-art-host`} data-reveal data-spot data-tilt style={{ ["--d" as string]: `${(i % 2) * 90}ms` }}>
            <span className="mo-big-n" aria-hidden="true">{s.n}</span>
            <div className="mo-svc-top">
              <ServiceArt kind={s.art} />
            </div>
            <h3 className="mo-h3"><T es={s.title.es} en={s.title.en} /></h3>
            <p className="mo-muted"><T es={s.body.es} en={s.body.en} /></p>
            <ul className="mo-tags">
              {s.tags.map((t) => (
                <li key={t.es}><T es={t.es} en={t.en} /></li>
              ))}
            </ul>
          </article>
        ))}

        <article className="mo-tile mo-s-12 mo-also" data-spot>
          <div className="mo-also-copy">
            <p className="mo-kicker"><T es="Y también" en="And also" /></p>
            <h3 className="mo-h3"><T es="Lo que hoy haces a mano." en="Whatever you still do by hand." /></h3>
            <p className="mo-muted">
              <T
                es="Automatizaciones, portales para tus clientes, agendas, cotizadores, tableros de indicadores, avisos por WhatsApp y correo. Si se repite todos los días, casi seguro se puede programar."
                en="Automations, client portals, booking calendars, quote builders, KPI dashboards, WhatsApp and email alerts. If it happens every day, it can almost certainly be automated."
              />
            </p>
          </div>
          <div className="mo-also-img">
            <Image
              src={sistemasIsometrico.src}
              width={sistemasIsometrico.width}
              height={sistemasIsometrico.height}
              alt="Ilustración de una computadora con código, un servidor y los lenguajes HTML, CSS, JavaScript y PHP"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </article>
      </div>
    </section>
  );
}

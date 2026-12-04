import Image from "next/image";
import { T } from "@/components/t";
import { Split } from "@/components/split";
import { ServiceList } from "@/components/mosaico/service-list";
import { sistemasIsometrico } from "@/lib/images";
import { SectionHead } from "@/components/mosaico/section-head";


export function MosaicoServices() {
  return (
    <section id="servicios" className="mo-sec mo-unband" aria-labelledby="servicios-title">
      <div className="mo-grid">
        <SectionHead
          id="servicios-title"
          kicker={<T es="Qué hacemos" en="What we do" />}
          title={<T es={<Split text="Una página web tiene que verse bien. Y también trabajar." mark="bien" />} en={<Split text="A website has to look good. And it has to work, too." mark="good" />} />}
          aside={
            <p className="mo-lead">
              <T
                es="El diseño es lo primero que ve tu cliente, y sí importa: de eso depende que confíe en ti. Detrás, la misma página puede cobrar, agendar, llevar tu inventario y ahorrarte horas de Excel."
                en="Design is the first thing your customer sees, and it matters: it decides whether they trust you. Behind it, the same site can take payments, book appointments, track inventory and save you hours of Excel."
              />
            </p>
          }
        />

        <div className="mo-tile mo-s-12 mo-svl" data-reveal>
          <ServiceList />
        </div>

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

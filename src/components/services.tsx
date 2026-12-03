import Image from "next/image";
import { T } from "@/components/t";
import { Split } from "@/components/split";
import { sistemasIsometrico } from "@/lib/images";
import { ServiceArt } from "@/components/service-art";

export const services = [
  {
    n: "01",
    short: { es: "Sitios rápidos que convierten visitas en mensajes y que Google encuentra.", en: "Fast sites that turn visits into messages and that Google can find." },
    art: "web" as const,
    title: { es: "Páginas web y landing pages", en: "Websites and landing pages" },
    body: {
      es: "Sitios rápidos que explican lo que haces y convierten visitas en mensajes. Se ven bien en el celular, cargan en segundos y Google los encuentra.",
      en: "Fast sites that explain what you do and turn visits into messages. They look right on a phone, load in seconds and Google can find them.",
    },
    tags: [
      { es: "Diseño con tu marca", en: "Designed around your brand" },
      { es: "Formularios y WhatsApp", en: "Forms and WhatsApp" },
      { es: "SEO básico", en: "SEO basics" },
      { es: "Español / inglés", en: "Spanish / English" },
    ],
  },
  {
    n: "02",
    short: { es: "Ventas, clientes, pagos o citas en un solo lugar, cada quien con su usuario.", en: "Sales, clients, payments or appointments in one place, everyone with their own login." },
    art: "panel" as const,
    title: { es: "Paneles administrativos", en: "Admin panels" },
    body: {
      es: "Un solo lugar para ver ventas, clientes, pagos o citas, sin buscar en diez archivos. Cada persona entra con su usuario y ve lo que le toca.",
      en: "One place to see sales, clients, payments or appointments without digging through ten files. Everyone logs in and sees what's theirs.",
    },
    tags: [
      { es: "Usuarios y roles", en: "Users and roles" },
      { es: "Reportes", en: "Reports" },
      { es: "Base de datos en la nube", en: "Cloud database" },
      { es: "Funciona en el celular", en: "Works on mobile" },
    ],
  },
  {
    n: "03",
    short: { es: "Macros, formularios y reportes que se arman solos, sin dejar tu Excel.", en: "Macros, forms and reports that build themselves, without leaving Excel." },
    art: "excel" as const,
    title: { es: "Excel y VBA a la medida", en: "Custom Excel and VBA" },
    body: {
      es: "Si tu empresa vive en Excel, no te pedimos que lo dejes. Lo automatizamos: macros, formularios y reportes que se arman solos. Menos copiar y pegar, menos errores.",
      en: "If your company runs on Excel, we won't ask you to drop it. We automate it: macros, forms and reports that build themselves. Less copy-paste, fewer mistakes.",
    },
    tags: [
      { es: "Macros", en: "Macros" },
      { es: "Formularios", en: "Forms" },
      { es: "Reportes automáticos", en: "Automatic reports" },
      { es: "Libros protegidos", en: "Protected workbooks" },
    ],
  },
  {
    n: "04",
    short: { es: "Inventario, ventas, compras, contabilidad y planillas en un solo sistema.", en: "Inventory, sales, purchasing, accounting and payroll in one system." },
    art: "erp" as const,
    title: { es: "ERP completo", en: "Full ERP" },
    body: {
      es: "Inventario, ventas, compras, contabilidad y planillas conectados en un sistema. Tu propia instalación, tu propia base de datos y funciones nuevas cuando las necesites.",
      en: "Inventory, sales, purchasing, accounting and payroll connected in one system. Your own install, your own database, and new features when you need them.",
    },
    tags: [
      { es: "Módulos por área", en: "Modules per department" },
      { es: "Tus datos, aparte", en: "Your data, kept separate" },
      { es: "Crece contigo", en: "Grows with you" },
    ],
  },
  {
    n: "05",
    short: { es: "Catálogo, carrito, pagos con tarjeta y pedidos por WhatsApp, a la medida o en Shopify.", en: "Catalog, cart, card payments and WhatsApp orders, custom-built or on Shopify." },
    art: "shop" as const,
    title: { es: "Tiendas en línea (Ecommerce)", en: "Online stores (Ecommerce)" },
    body: {
      es: "Tu catálogo en internet, con carrito, pagos con tarjeta y pedidos que te llegan por WhatsApp. La hacemos a la medida o la montamos en Shopify, según lo que más le convenga a tu negocio.",
      en: "Your catalog online, with a cart, card payments and orders that reach you on WhatsApp. We build it from scratch or set it up on Shopify, whichever suits your business best.",
    },
    tags: [
      { es: "A la medida o Shopify", en: "Custom or Shopify" },
      { es: "Pagos con tarjeta", en: "Card payments" },
      { es: "Pedidos por WhatsApp", en: "Orders via WhatsApp" },
      { es: "Inventario conectado", en: "Connected inventory" },
    ],
  },
];

export function Services() {
  return (
    <section id="servicios" className="section" aria-labelledby="servicios-title">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end">
          <div>
            <p className="kicker" data-reveal><T es="Qué hacemos" en="What we do" /></p>
            <h2 id="servicios-title" className="display mt-5 text-[length:var(--step-4)]" data-reveal="lines">
              <T
                es={<Split text="Una página web tiene que verse bien. Y también trabajar." mark="bien" />}
                en={<Split text="A website has to look good. And it has to work, too." mark="good" />}
              />
            </h2>
          </div>
          <p className="lead max-w-[36rem]" data-reveal style={{ ["--d" as string]: "80ms" }}>
            <T
              es="El diseño es lo primero que ve tu cliente, y sí importa: de eso depende que confíe en ti. Detrás, la misma página puede cobrar, agendar, llevar tu inventario, mandar reportes y ahorrarte horas de Excel. Trabajamos en cuatro frentes, y casi siempre se combinan."
              en="Design is the first thing your customer sees, and it matters: it decides whether they trust you. Behind it, the same site can take payments, book appointments, track inventory, send reports and save you hours of Excel. We work on four fronts, and they usually end up working together."
            />
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {services.map((s) => (
            <article key={s.n} className="service-row" data-reveal>
              <div className="flex items-start justify-between gap-4">
                <span className="service-num">{s.n}</span>
                <ServiceArt kind={s.art} />
              </div>
              <h3 className="display text-[length:var(--step-3)] !leading-[1.08]">
                <T es={s.title.es} en={s.title.en} />
              </h3>
              <div>
                <p className="text-[color-mix(in_oklab,var(--snow)_80%,var(--mist))]">
                  <T es={s.body.es} en={s.body.en} />
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <li key={t.es} className="tag"><T es={t.es} en={t.en} /></li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="glass-card mt-4 grid overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-[var(--deep)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="flex flex-col justify-center gap-5 p-[clamp(1.75rem,1rem+3vw,3.5rem)]">
            <p className="kicker"><T es="Y también" en="And also" /></p>
            <h3 className="display text-[length:var(--step-3)]">
              <T es="Lo que hoy haces a mano." en="Whatever you still do by hand." />
            </h3>
            <p className="text-[color-mix(in_oklab,var(--snow)_80%,var(--mist))]">
              <T
                es="Automatizaciones, portales para tus clientes, agendas, cotizadores, tableros de indicadores, avisos por WhatsApp y correo. Si se repite todos los días, casi seguro se puede programar."
                en="Automations, client portals, booking calendars, quote builders, KPI dashboards, WhatsApp and email alerts. If it happens every day, it can almost certainly be automated."
              />
            </p>
          </div>
          <div className="photo photo-tint !rounded-none min-h-64">
            <Image
              src={sistemasIsometrico.src}
              width={sistemasIsometrico.width}
              height={sistemasIsometrico.height}
              alt="Ilustración de una computadora con código, un servidor y los lenguajes HTML, CSS, JavaScript y PHP"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="absolute inset-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

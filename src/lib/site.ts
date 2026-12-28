export const site = {
  name: "Monterroso Dev Studio",

  email: "Jocetony02@gmail.com",
  phoneDisplay: "+502 3764 5139",
  whatsapp: "50237645139",
  location: { es: "Guatemala · clientes de cualquier país", en: "Guatemala · clients anywhere" },

  hours: null as null | { es: string; en: string },

  github: null as null | string,

  social: [] as { label: string; href: string }[],

  url: process.env.SITE_URL || "https://studiomonterroso.com",
};

export const world = {
  home: "https://world.studiomonterroso.com/",
  prices: "https://world.studiomonterroso.com/precios",
  supabaseUrl: "https://mrujxfkrvzfotvxgfadg.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ydWp4Zmtydnpmb3R2eGdmYWRnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA4MTY0MzEsImV4cCI6MjEwNjM5MjQzMX0.ldBJ-n8u1sjMK5RuzI7hngoc_EocwA3_y4WnPAS_-ys",
};

export const projects: {
  cat: "web" | "panel" | "erp" | "esp";
  name: { es: string; en: string };
  body: { es: string; en: string };
  demo: string | null;
}[] = [
  {
    cat: "panel",
    name: { es: "Control Administrativo", en: "Admin Control" },
    body: {
      es: "Panel con inicio de sesión donde eliges la empresa y ves su información, con temas de color y modo claro u oscuro.",
      en: "A login-protected panel where you pick the company and see its data, with color themes and light or dark mode.",
    },
    demo: "https://studiomonterroso.com/DemoAdministrativo/",
  },
  {
    cat: "erp",
    name: { es: "ProMad Cloud", en: "ProMad Cloud" },
    body: {
      es: "ERP propio que se instala por cliente: su dirección web, su base de datos y sus funciones, sin mezclarse con nadie más.",
      en: "Our own ERP, installed per client: their own address, their own database and their own features, never mixed with anyone else's.",
    },
    demo: null,
  },
  {
    cat: "esp",
    name: { es: "AR Monterroso", en: "AR Monterroso" },
    body: {
      es: "Evaluación de riesgo AML/CFT para firmas contables, bajo el Decreto 15-2026 de Guatemala.",
      en: "AML/CFT risk assessment for accounting firms under Guatemala's Decree 15-2026.",
    },
    demo: null,
  },
  {
    cat: "panel",
    name: { es: "Centro de sistemas", en: "Systems hub" },
    body: {
      es: "Reúne contabilidad, agendas, calendario, pagos, planillas y cierres de una firma de auditoría en un mismo lugar.",
      en: "Brings an audit firm's accounting, agendas, calendar, payments, payroll and closings into one place.",
    },
    demo: null,
  },
  {
    cat: "panel",
    name: { es: "Inventario y ventas", en: "Inventory and sales" },
    body: {
      es: "Productos únicos, varias vendedoras, cajas, gastos y comisiones que se calculan solas.",
      en: "One-of-a-kind products, several sellers, cash registers, expenses and commissions that calculate themselves.",
    },
    demo: "https://studiomonterroso.com/LaCabana/demo",
  },
  {
    cat: "panel",
    name: { es: "Panel para restaurante", en: "Restaurant panel" },
    body: {
      es: "La administración de un restaurante, desde el navegador.",
      en: "Running a restaurant's back office from the browser.",
    },
    demo: null,
  },
  {
    cat: "panel",
    name: { es: "Clientes y reportes", en: "Clients and reports" },
    body: {
      es: "Seguimiento de clientes y reportes para una empresa agropecuaria.",
      en: "Client tracking and reporting for an agricultural business.",
    },
    demo: null,
  },
  {
    cat: "panel",
    name: { es: "Control de proyectos", en: "Project tracking" },
    body: {
      es: "Acceso por usuario y el avance de cada proyecto en una sola vista.",
      en: "Per-user access and every project's progress in a single view.",
    },
    demo: null,
  },
  {
    cat: "web",
    name: { es: "Web corporativa", en: "Corporate website" },
    body: {
      es: "Sitio para una firma de auditoría y consultoría.",
      en: "Website for an audit and consulting firm.",
    },
    demo: "https://firmamonterroso.github.io/Web-Monterroso/",
  },
  {
    cat: "esp",
    name: { es: "Foco del día", en: "Focus of the day" },
    body: {
      es: "Una app pequeña de productividad personal.",
      en: "A small personal productivity app.",
    },
    demo: null,
  },
];

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const projectTypes = [
  { id: "web", es: "Página web", en: "Website" },
  { id: "tienda", es: "Tienda en línea", en: "Online store" },
  { id: "panel", es: "Panel administrativo", en: "Admin panel" },
  { id: "excel", es: "Excel y VBA", en: "Excel & VBA" },
  { id: "erp", es: "ERP", en: "ERP" },
  { id: "otro", es: "Otra cosa", en: "Something else" },
] as const;

export type ProjectType = (typeof projectTypes)[number]["id"];

export const palettes = [
  { id: "eucalipto", es: "Eucalipto", en: "Eucalyptus", tone: "light", ink: "#f7f2ea", accent: "#3f6457", a2: "#7a2e3b" },
  { id: "crema", es: "Blanco", en: "White", tone: "light", ink: "#eef1f5", accent: "#1f3f72", a2: "#4f8fe0" },
  { id: "cielo", es: "Cielo", en: "Sky", tone: "light", ink: "#e8f3fc", accent: "#1769b8", a2: "#7cc4f2" },
  { id: "esmeralda", es: "Esmeralda", en: "Emerald", tone: "light", ink: "#ecf6f2", accent: "#0f6e5a", a2: "#3fbf9b" },
  { id: "uva", es: "Uva", en: "Grape", tone: "light", ink: "#f2effc", accent: "#5b3fd1", a2: "#a78bfa" },
  { id: "oceano", es: "Océano", en: "Ocean", tone: "light", ink: "#e9f5f6", accent: "#0b6874", a2: "#2ec4c9" },
  { id: "cereza", es: "Cereza", en: "Cherry", tone: "light", ink: "#fbf0f2", accent: "#b3203f", a2: "#e8577a" },
  { id: "perla", es: "Perla", en: "Pearl", tone: "light", ink: "#f1f2f4", accent: "#2b2f36", a2: "#5b7fa6" },
  { id: "eucanoche", es: "Eucalipto de noche", en: "Night eucalyptus", tone: "dark", ink: "#121412", accent: "#8fb8aa", a2: "#2c312c" },
  { id: "marino", es: "Marino", en: "Navy", tone: "dark", ink: "#07111f", accent: "#6cb4ff", a2: "#1b3659" },
  { id: "medianoche", es: "Medianoche", en: "Midnight", tone: "dark", ink: "#0a0b1e", accent: "#a78bfa", a2: "#262a58" },
  { id: "noche", es: "Bosque nocturno", en: "Night forest", tone: "dark", ink: "#06140f", accent: "#6ee7b7", a2: "#1a3d2f" },
  { id: "abismo", es: "Abismo", en: "Abyss", tone: "dark", ink: "#041418", accent: "#2dd4bf", a2: "#153e4b" },
  { id: "ciruela", es: "Ciruela", en: "Plum", tone: "dark", ink: "#170a19", accent: "#f0abfc", a2: "#422249" },
  { id: "carbon", es: "Carbón", en: "Charcoal", tone: "dark", ink: "#0e0e10", accent: "#ff5a75", a2: "#2d2d33" },
  { id: "grafito", es: "Grafito", en: "Graphite", tone: "dark", ink: "#15171b", accent: "#8fb8ff", a2: "#323741" },
] as const;

export type PaletteId = (typeof palettes)[number]["id"];

export const portada = {
  titulo: {
    es: "Tu negocio vende, agenda y cobra hasta cuando duermes.",
    en: "Your business sells, books and gets paid even while you sleep.",
  },
  texto: {
    es: "Tus papeles ya dicen cómo trabajas. Hacemos el sistema con esa forma.",
    en: "Your paperwork already shows how you work. We build the system around it.",
  },
  papeles: [
    { es: ["Pedidos lunes", "2 pasteles, 10 am", "12 panes, ya", "docena, fiado", "1 pastel, ¿quién?"], en: ["Monday orders", "2 cakes, 10 am", "12 rolls, done", "a dozen, on credit", "1 cake, for who?"] },
    { es: ["Citas", "jue: catering", "vie: 2 a la misma", "hora, mover una", "sáb: no me acuerdo"], en: ["Bookings", "Thu: catering", "Fri: 2 at the same", "time, move one", "Sat: can't recall"] },
    { es: ["Recibo", "pastel 3 leches", "abono", "falta: ???"], en: ["Receipt", "tres leches cake", "part paid", "owed: ???"] },
  ],
  pedidos: [
    { es: "2 pasteles", en: "2 cakes", dato: { es: "10:00", en: "10:00" } },
    { es: "12 panes", en: "12 rolls", dato: { es: "Entregado", en: "Delivered" } },
    { es: "1 docena", en: "1 dozen", dato: { es: "Por cobrar", en: "Unpaid" } },
  ],
  pedidosNuevos: [
    { es: "1 pastel", en: "1 cake", dato: { es: "11:15", en: "11:15" } },
    { es: "24 panes", en: "24 rolls", dato: { es: "13:00", en: "13:00" } },
    { es: "3 docenas", en: "3 dozen", dato: { es: "16:30", en: "16:30" } },
    { es: "Pan para evento", en: "Event bread", dato: { es: "17:00", en: "17:00" } },
  ],
  citas: [
    { dia: 14, es: "Jueves 14", en: "Thursday 14", dato: { es: "Catering, 9:00", en: "Catering, 9:00" } },
    { dia: 15, es: "Viernes 15", en: "Friday 15", dato: { es: "Prueba, 14:00", en: "Tasting, 14:00" } },
    { dia: 16, es: "Sábado 16", en: "Saturday 16", dato: { es: "Libre", en: "Open" } },
  ],
};

export const sistema = {
  servicios: [
    { nombre: { es: "Páginas web", en: "Websites" }, texto: { es: "Sitios rápidos que convierten visitas en mensajes y que Google encuentra.", en: "Fast sites that turn visits into messages and that Google can find." } },
    { nombre: { es: "Paneles administrativos", en: "Admin panels" }, texto: { es: "Ventas, clientes, pagos o citas en un solo lugar, cada quien con su usuario.", en: "Sales, clients, payments or bookings in one place, each person with their own login." } },
    { nombre: { es: "Excel y VBA a la medida", en: "Custom Excel and VBA" }, texto: { es: "Macros, formularios y reportes que se arman solos, sin dejar tu Excel.", en: "Macros, forms and reports that build themselves, without leaving your Excel." } },
    { nombre: { es: "ERP completo", en: "Full ERP" }, texto: { es: "Inventario, ventas, compras, contabilidad y planillas en un solo sistema.", en: "Inventory, sales, purchasing, accounting and payroll in a single system." } },
    { nombre: { es: "Tiendas en línea", en: "Online stores" }, texto: { es: "Catálogo, carrito, pagos con tarjeta y pedidos por WhatsApp, a la medida o en Shopify.", en: "Catalog, cart, card payments and WhatsApp orders, custom built or on Shopify." } },
  ],
  aMano: [
    { antes: { es: "Anotar las citas", en: "Writing down bookings" }, ahora: { es: "Agenda en línea", en: "Online calendar" } },
    { antes: { es: "Calcular cada precio", en: "Working out every price" }, ahora: { es: "Cotizador", en: "Quote builder" } },
    { antes: { es: "Avisar uno por uno", en: "Messaging one by one" }, ahora: { es: "Avisos por WhatsApp", en: "WhatsApp alerts" } },
    { antes: { es: "Sumar las ventas", en: "Adding up sales" }, ahora: { es: "Tablero de indicadores", en: "KPI dashboard" } },
    { antes: { es: "Mandar cada estado de cuenta", en: "Sending every statement" }, ahora: { es: "Portal de clientes", en: "Client portal" } },
  ],
  pasos: [
    { titulo: { es: "Escuchamos", en: "We listen" }, texto: { es: "Una llamada o una reunión para entender qué haces hoy, qué te quita tiempo y adónde quieres llegar.", en: "A call or a meeting to understand what you do today, what eats your time and where you want to go." } },
    { titulo: { es: "Diseñamos", en: "We design" }, texto: { es: "Colores, letra y recorrido de cada página, en pantalla. Tú lo apruebas antes de programar.", en: "Colors, type and the flow of every page, on screen. You approve it before we code." } },
    { titulo: { es: "Cotizamos", en: "We quote" }, texto: { es: "Precio claro y por escrito. Te recomendamos el plan que resuelve tu problema, no el más caro.", en: "A clear price in writing. We suggest the plan that solves your problem, not the priciest one." } },
    { titulo: { es: "Construimos", en: "We build" }, texto: { es: "Programamos por etapas. Lo pruebas en tu celular, tu tablet y tu computadora.", en: "We code in stages. You try it on your phone, your tablet and your computer." } },
    { titulo: { es: "Entregamos y seguimos", en: "We deliver and stay" }, texto: { es: "Publicamos, te enseñamos a usarlo y seguimos a la mano. El sistema crece con tu negocio.", en: "We launch, show you how to use it and stay close. The system grows with your business." } },
  ],
  negocios: [
    { es: "una barbería o salón", en: "a barbershop or salon" },
    { es: "un restaurante o cafetería", en: "a restaurant or café" },
    { es: "una tienda o comercio", en: "a shop" },
    { es: "un negocio de servicios", en: "a service business" },
    { es: "una iglesia u organización", en: "a church or organization" },
    { es: "otro negocio", en: "another business" },
  ],
  necesidades: [
    { id: "web", es: "una página web", en: "a website", propuesta: { es: "Una página web con tu marca, formularios y WhatsApp", en: "A website with your brand, forms and WhatsApp" } },
    { id: "tienda", es: "una tienda en línea", en: "an online store", propuesta: { es: "Una tienda con catálogo, carrito y pagos", en: "A store with catalog, cart and payments" } },
    { id: "panel", es: "un panel administrativo", en: "an admin panel", propuesta: { es: "Un panel con ventas, clientes y pagos juntos", en: "A panel with sales, clients and payments together" } },
    { id: "excel", es: "automatizar mi Excel", en: "to automate my Excel", propuesta: { es: "Macros y reportes que se arman solos", en: "Macros and reports that build themselves" } },
    { id: "erp", es: "un ERP", en: "an ERP", propuesta: { es: "Un ERP por módulos que crece contigo", en: "A modular ERP that grows with you" } },
    { id: "otro", es: "otra cosa", en: "something else", propuesta: { es: "Lo platicamos y lo armamos a tu medida", en: "We talk it over and build it to fit" } },
  ] satisfies { id: ProjectType; es: string; en: string; propuesta: { es: string; en: string } }[],
};

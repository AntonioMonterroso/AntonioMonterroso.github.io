/* ═══════════════════════════════════════════════════════════════════════════
   CONTENIDO EDITABLE DE LA PÁGINA — Monterroso Dev Studio

   Aquí cambias contacto, links de GitHub, redes, horario, precios y proyectos.
   Reglas sencillas:
     • El texto va entre comillas: "así".
     • Donde dice null significa "todavía no hay". Cámbialo por "el-link-entre-comillas".
     • No borres las comas del final de cada línea.
   Si editas este archivo en github.com y guardas (Commit changes), la página
   se vuelve a publicar sola en uno o dos minutos.
   ═══════════════════════════════════════════════════════════════════════════ */

export const site = {
  name: "Monterroso Dev Studio",

  // ── Contacto ──────────────────────────────────────────────────────────────
  email: "Jocetony02@gmail.com",
  phoneDisplay: "+502 3764 5139", // como se ve en la página
  whatsapp: "50237645139", // solo números, con código de país (502)
  location: { es: "Guatemala · clientes de cualquier país", en: "Guatemala · clients anywhere" },

  // Horario de atención. Ejemplo: { es: "Lunes a viernes, 8:00 a 17:00", en: "Monday to Friday, 8am to 5pm" }
  hours: null as null | { es: string; en: string },

  // ── GitHub y redes ────────────────────────────────────────────────────────
  // Tu perfil de GitHub. Ejemplo: "https://github.com/tu-usuario"
  github: null as null | string,

  // Redes sociales. Ejemplo:
  // social: [
  //   { label: "Instagram", href: "https://instagram.com/tu-cuenta" },
  //   { label: "LinkedIn", href: "https://linkedin.com/in/tu-perfil" },
  // ],
  social: [] as { label: string; href: string }[],

  // Dirección pública de la página. La publicación en GitHub la llena sola;
  // dominio propio: studiomonterroso.com (comprado en Porkbun, 2026-11-11).
  url: process.env.SITE_URL || "https://studiomonterroso.com",
};

/* ── Monterroso World (tu app y tus precios) ─────────────────────────────────
   Los precios de abajo se editan en la app (Trabajo → Precios públicos) y se
   leen en vivo: no hace falta tocar esta página para cambiarlos.
   La llave "anon" es pública por diseño (solo permite leer lo publicado).   */
export const world = {
  home: "https://world.studiomonterroso.com/",
  prices: "https://world.studiomonterroso.com/precios",
  supabaseUrl: "https://mrujxfkrvzfotvxgfadg.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ydWp4Zmtydnpmb3R2eGdmYWRnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA4MTY0MzEsImV4cCI6MjEwNjM5MjQzMX0.ldBJ-n8u1sjMK5RuzI7hngoc_EocwA3_y4WnPAS_-ys",
};

/* ── Proyectos (sección "Trabajos") ──────────────────────────────────────────
   Para cada proyecto, cambia  demo: null  por el link de su demo, por ejemplo
   demo: "https://github.com/tu-usuario/promad-cloud",
   Mientras diga null, la página muestra "(demo en GitHub, próximamente)".
   cat puede ser: "web", "panel", "erp" o "esp" (especializado).            */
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

/* ─────────────── De aquí para abajo no hace falta tocar nada ─────────────── */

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
  { id: "eucalipto", es: "Eucalipto", en: "Eucalyptus", tone: "light", ink: "#eef2ef", accent: "#3f6457", a2: "#a88b5c" },
  { id: "crema", es: "Blanco", en: "White", tone: "light", ink: "#eef1f5", accent: "#1f3f72", a2: "#4f8fe0" },
  { id: "cielo", es: "Cielo", en: "Sky", tone: "light", ink: "#e8f3fc", accent: "#1769b8", a2: "#7cc4f2" },
  { id: "esmeralda", es: "Esmeralda", en: "Emerald", tone: "light", ink: "#ecf6f2", accent: "#0f6e5a", a2: "#3fbf9b" },
  { id: "uva", es: "Uva", en: "Grape", tone: "light", ink: "#f2effc", accent: "#5b3fd1", a2: "#a78bfa" },
  { id: "oceano", es: "Océano", en: "Ocean", tone: "light", ink: "#e9f5f6", accent: "#0b6874", a2: "#2ec4c9" },
  { id: "cereza", es: "Cereza", en: "Cherry", tone: "light", ink: "#fbf0f2", accent: "#b3203f", a2: "#e8577a" },
  { id: "perla", es: "Perla", en: "Pearl", tone: "light", ink: "#f1f2f4", accent: "#2b2f36", a2: "#5b7fa6" },
  { id: "eucanoche", es: "Eucalipto de noche", en: "Night eucalyptus", tone: "dark", ink: "#0c1311", accent: "#8fb8aa", a2: "#24362f" },
  { id: "marino", es: "Marino", en: "Navy", tone: "dark", ink: "#07111f", accent: "#6cb4ff", a2: "#1b3659" },
  { id: "medianoche", es: "Medianoche", en: "Midnight", tone: "dark", ink: "#0a0b1e", accent: "#a78bfa", a2: "#262a58" },
  { id: "noche", es: "Bosque nocturno", en: "Night forest", tone: "dark", ink: "#06140f", accent: "#6ee7b7", a2: "#1a3d2f" },
  { id: "abismo", es: "Abismo", en: "Abyss", tone: "dark", ink: "#041418", accent: "#2dd4bf", a2: "#153e4b" },
  { id: "ciruela", es: "Ciruela", en: "Plum", tone: "dark", ink: "#170a19", accent: "#f0abfc", a2: "#422249" },
  { id: "carbon", es: "Carbón", en: "Charcoal", tone: "dark", ink: "#0e0e10", accent: "#ff5a75", a2: "#2d2d33" },
  { id: "grafito", es: "Grafito", en: "Graphite", tone: "dark", ink: "#15171b", accent: "#8fb8ff", a2: "#323741" },
] as const;

export type PaletteId = (typeof palettes)[number]["id"];

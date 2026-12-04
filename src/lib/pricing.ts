import { world } from "@/lib/site";

/* Precios y propuestas: los datos los edita Antonio en Monterroso World (Trabajo → Precios públicos y Propuestas)
   y esta página los lee en vivo. Aquí solo viven los tipos, las cuentas y los textos de arranque. */
export type Feature = { text: string; included: boolean };
export type Billing = "once" | "monthly" | "both";
export type PayMode = "once" | "monthly";
export type Pkg = {
  id: string; name: string; tagline: string | null; kind: "closed" | "custom";
  setup_fee: number; monthly_fee: number; once_price?: number; billing?: Billing;
  price_note: string | null; category?: string | null; show_price?: boolean;
  features: Feature[]; recommended: boolean; published: boolean; position: number;
};
export type Extra = { id: string; name: string; detail: string | null; amount: number; period: "once" | "month" | "year"; approx: boolean; published: boolean; position: number };
export type Pair = { title: string; text: string };
export type Example = { sector: string; problem: string; solution: string };
export type Page = {
  steps: Pair[]; faq: { q: string; a: string }[];
  monthlyTitle: string; monthlyText: string; footer: string; validity_days: number;
  examplesTitle: string; examplesSub: string; examples: Example[];
  pricesTitle: string; pricesSub: string;
  whatsapp_text: string;
};

export const PERIOD_LABEL = { once: { es: "una vez", en: "one time" }, month: { es: "al mes", en: "per month" }, year: { es: "al año", en: "per year" } } as const;
/** Los impuestos se muestran como un simple "con impuestos": el cliente no ve el porcentaje. */
export const TAX_RATE = 0.12;
const r2 = (n: number) => Math.round(n * 100) / 100;

export const DEFAULT_PAGE: Page = {
  steps: [
    { title: "Inicio del proyecto", text: "Se abona la activación para comenzar con tu marca, logotipo, precios e imágenes." },
    { title: "Configuración e integración", text: "Dejamos listo tu catálogo, horarios y el panel de administración en tu teléfono." },
    { title: "Capacitación", text: "Te muestro cómo usar tu panel, gestionar tu información y revisar tus números." },
    { title: "Entrega y puesta en marcha", text: "Lo dejamos listo para compartir con tus clientes. La fecha de entrega depende del paquete y va escrita en la propuesta." },
  ],
  faq: [
    { q: "¿Cómo me piden o reservan mis clientes?", a: "Desde tu página. Eligen lo que quieren y, si hace falta, el día y la hora. Confirman con su nombre y teléfono, sin crear contraseñas." },
    { q: "¿Y si prefieren escribirme?", a: "Pueden seguir escribiéndote por WhatsApp con el botón integrado en la página." },
    { q: "¿Mis datos están seguros?", a: "Sí. Tu base de clientes, historial y finanzas son privados y solo se ven desde tu cuenta de administrador." },
    { q: "¿Puedo cambiar de paquete después?", a: "Sí. Puedes empezar con uno y subir al otro cuando quieras, pagando solo la diferencia." },
  ],
  monthlyTitle: "¿Qué incluye la mensualidad?",
  monthlyText: "El sistema funcionando 24/7, soporte por WhatsApp, cambios de precios, fotos y ajustes pequeños, actualizaciones continuas, respaldo diario de datos y la infraestructura. Mínimo de permanencia inicial de 3 meses. Tus datos son 100% tuyos. Los cambios grandes se analizan y pueden ajustar la mensualidad.",
  footer: "Precios expresados en quetzales. Si necesitas factura, activa «Con impuestos» para ver el precio final. Los montos del dominio son aproximados y los fijan los proveedores globales.",
  validity_days: 15,
  examplesTitle: "Problemas que ya resolvemos",
  examplesSub: "Cada negocio es distinto, pero los dolores se parecen. Estos son ejemplos del tipo de proyectos que construyo.",
  examples: [
    { sector: "Barbería o salón", problem: "Las citas llegan por WhatsApp y se cruzan; los clientes faltan sin avisar.", solution: "Reservas en línea con horas libres, recordatorios en un toque y la agenda del día en tu teléfono." },
    { sector: "Pastelería y postres", problem: "Los pedidos por encargo se anotan en una libreta: se pierden fechas, anticipos y gustos del cliente.", solution: "Catálogo de postres con fotos y precios, pedidos con fecha de entrega, anticipo y saldo, y un aviso el día de cada entrega." },
    { sector: "Restaurante o cafetería", problem: "Menú, ventas del día y gastos viven en papeles y en la memoria de alguien.", solution: "Un panel donde ves lo vendido hoy, los gastos y el cierre de caja, y cambias el menú tú mismo." },
    { sector: "Tienda con vendedoras", problem: "Inventario de productos únicos y comisiones calculadas a mano cada fin de mes.", solution: "Inventario, cajas y gastos en un solo lugar, con las comisiones calculadas solas." },
    { sector: "Oficina o despacho formal", problem: "Agendas, pagos, planillas y cierres en carpetas distintas; nadie sabe qué sigue.", solution: "Un centro de sistemas con usuarios y roles: cada persona ve lo suyo y todo queda ordenado por cliente." },
    { sector: "Empresa con clientes y reportes", problem: "Seguimiento de clientes en hojas sueltas y reportes armados a mano.", solution: "Seguimiento de clientes y reportes descargables, siempre al día." },
  ],
  pricesTitle: "Precios de proyectos listos",
  pricesSub: "Si ya sabes lo que necesitas, aquí está claro. ¿Algo distinto? Pide una propuesta y la preparo a tu medida.",
  whatsapp_text: "Hola, vi tus precios y me interesa",
};

// ───────── Qué recomendar según lo que quiere lograr ─────────
export type Goal = "found" | "booking" | "control" | "accounting" | "domain" | "other";
export const GOALS: { id: Goal; es: string; en: string; why: string }[] = [
  { id: "found", es: "Que me encuentren en internet", en: "Be found online", why: "Una página clara con tus servicios, tu ubicación y un botón de WhatsApp hace que quien te busca te encuentre y te escriba." },
  { id: "booking", es: "Recibir citas o reservas solo", en: "Get bookings on autopilot", why: "Con reservas en línea, tus clientes eligen su hora a cualquier hora y tú dejas de contestar el mismo mensaje cien veces." },
  { id: "control", es: "Controlar ventas, inventario o clientes", en: "Track sales, stock or clients", why: "Un sistema a tu medida te muestra cuánto entró, qué falta y quién te compra, sin hojas sueltas." },
  { id: "accounting", es: "Ordenar mi contabilidad o mis reportes", en: "Organize my books or reports", why: "Los reportes que hoy armas a mano pueden salir solos, con tu forma de trabajar." },
  { id: "domain", es: "Tener mi propio dominio (.com)", en: "Have my own .com domain", why: "Un .com a tu nombre se ve serio y se recuerda fácil." },
  { id: "other", es: "Otra cosa", en: "Something else", why: "Cuéntame y lo pensamos juntos." },
];
export function recommendPkg(goals: Goal[], pkgs: Pkg[]): Pkg | undefined {
  const sorted = [...pkgs].sort((a, b) => a.position - b.position);
  const closed = sorted.filter((p) => p.kind === "closed");
  const custom = sorted.find((p) => p.kind === "custom");
  if (goals.includes("control") || goals.includes("accounting")) return custom ?? closed.at(-1);
  if (goals.includes("booking")) return closed.find((p) => p.recommended) ?? closed.at(-1) ?? custom;
  if (goals.includes("found")) return closed[0] ?? custom;
  return closed.find((p) => p.recommended) ?? closed[0] ?? custom;
}

// ───────── Cuentas ─────────
export const billingOf = (p: Pkg): Billing => p.billing ?? "monthly";
export function payOptions(p: Pkg): { mode: PayMode; once: number; setup: number; monthly: number }[] {
  const b = billingOf(p);
  const out: { mode: PayMode; once: number; setup: number; monthly: number }[] = [];
  if ((b === "once" || b === "both") && Number(p.once_price) > 0) out.push({ mode: "once", once: Number(p.once_price), setup: 0, monthly: 0 });
  if (b === "monthly" || b === "both" || out.length === 0) out.push({ mode: "monthly", once: 0, setup: Number(p.setup_fee), monthly: Number(p.monthly_fee) });
  return out;
}
export type Line = { id: string; label: string; detail?: string; qty: number; unit: number; period: "once" | "month" | "year"; optional?: boolean; on?: boolean };
let n = 0;
const uid = () => `l${++n}`;
export function linesFromPick(o: { pkg?: Pkg; extras: Extra[]; mode?: PayMode }): Line[] {
  const out: Line[] = [];
  if (o.pkg) {
    const opts = payOptions(o.pkg);
    const x = opts.find((q) => q.mode === o.mode) ?? opts[0];
    if (x.mode === "once") out.push({ id: uid(), label: `Pago único · ${o.pkg.name}`, qty: 1, unit: x.once, period: "once" });
    else {
      if (x.setup > 0) out.push({ id: uid(), label: `Activación · ${o.pkg.name}`, qty: 1, unit: x.setup, period: "once" });
      if (x.monthly > 0) out.push({ id: uid(), label: `Mensualidad · ${o.pkg.name}`, qty: 1, unit: x.monthly, period: "month" });
    }
  }
  for (const e of o.extras) out.push({ id: uid(), label: e.name, qty: 1, unit: Number(e.amount), period: e.period });
  return out;
}
/** Suma por periodo; con `taxes` se muestra el precio final con impuestos. */
export function totals(lines: Line[], taxes: boolean): { once: number; month: number; year: number } {
  const by = (p: Line["period"]) => lines.filter((l) => l.period === p && (!l.optional || l.on)).reduce((s, l) => s + Math.max(0, l.qty) * Math.max(0, l.unit), 0);
  const k = taxes ? 1 + TAX_RATE : 1;
  return { once: r2(by("once") * k), month: r2(by("month") * k), year: r2(by("year") * k) };
}
const GTQ = new Intl.NumberFormat("es-GT", { style: "currency", currency: "GTQ", maximumFractionDigits: 2 });
export const money = (v: number) => GTQ.format(v);

// ───────── Lectura pública (no requiere sesión) ─────────
async function rpc<T>(fn: string, body: object): Promise<T | null> {
  try {
    const r = await fetch(`${world.supabaseUrl}/rest/v1/rpc/${fn}`, {
      method: "POST",
      headers: { apikey: world.anonKey, Authorization: `Bearer ${world.anonKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return r.ok ? ((await r.json()) as T) : null;
  } catch {
    return null;
  }
}
export type Pricing = { page: Partial<Page>; packages: Pkg[]; extras: Extra[] };
export const fetchPricing = () => rpc<Pricing>("public_pricing", {});

export type Milestone = { id: string; title: string; status: "todo" | "doing" | "done"; note?: string };
export type UpdateNote = { id: string; date: string; text: string };
export type Progress = { milestones?: Milestone[]; updates?: UpdateNote[]; eta?: string | null; headline?: string };
export type Body = { intro: string; sections: { title: string; items: string[] }[]; exclusions: string[]; support: string; process: Pair[]; conditions: string[]; notes: string };
export type SharedQuote = {
  title: string; client_name: string; client_contact: string | null; status: "draft" | "sent" | "accepted" | "rejected";
  lines: Line[]; iva: "none" | "included" | "added"; upfront_pct: number; valid_until: string | null;
  body: Body; progress?: Progress; page: Partial<Page>; created_at?: string;
};
export const fetchQuote = (t: string) => rpc<SharedQuote>("quote_by_token", { t });

/** Si la lectura falla (sin internet, por ejemplo), se muestran los paquetes de arranque en lugar de dejar vacía la sección. */
export const FALLBACK_PACKAGES: Pkg[] = [
  { id: "f1", name: "Página web", tagline: "Tu vitrina en internet. Muestra tu negocio de manera profesional.", kind: "closed", setup_fee: 600, monthly_fee: 300, price_note: null, recommended: false, published: true, position: 1, billing: "monthly", category: "General",
    features: [{ text: "Diseño propio con tus colores, logo y fotos", included: true }, { text: "Catálogo de servicios o productos con precios", included: true }, { text: "Ubicación, horario y forma de contacto", included: true }, { text: "Botón de WhatsApp para que te escriban", included: true }, { text: "Vista previa bonita al compartir el link", included: true }, { text: "Sin pedidos ni reservas en línea", included: false }, { text: "Sin panel de administración", included: false }] },
  { id: "f2", name: "Página + pedidos o citas", tagline: "Tu página, y tus clientes te piden o reservan desde ella.", kind: "closed", setup_fee: 1000, monthly_fee: 300, price_note: null, recommended: false, published: true, position: 2, billing: "monthly", category: "General",
    features: [{ text: "Todo lo de la Página web", included: true }, { text: "Pedidos o citas en línea desde tu página", included: true }, { text: "Cada pedido o cita te llega por WhatsApp", included: true }, { text: "Panel sencillo en tu teléfono para verlos", included: true }, { text: "Sin finanzas ni reportes", included: false }] },
  { id: "f3", name: "Sistema completo", tagline: "Todo lo anterior, más el sistema automatizado que trabaja por ti.", kind: "closed", setup_fee: 2500, monthly_fee: 750, price_note: null, recommended: true, published: true, position: 3, billing: "monthly", category: "General",
    features: [{ text: "Pedidos, citas o reservas en línea, según tu negocio", included: true }, { text: "Tu cliente confirma, cambia o cancela solo", included: true }, { text: "Panel en el teléfono (se instala como app)", included: true }, { text: "Avisos al teléfono de cada pedido o cita nueva", included: true }, { text: "Clientes con su historial y preferencias", included: true }, { text: "Puntos de fidelidad, referidos y combos (opcionales)", included: true }, { text: "Finanzas: ingresos, gastos, reportes y cierre de caja", included: true }, { text: "Recibo en imagen para enviar al cliente", included: true }, { text: "Datos de clientes totalmente protegidos y privados", included: true }] },
  { id: "f4", name: "Programa a tu medida", tagline: "Sistemas hechos para tu operación, con módulos a tu elección.", kind: "custom", setup_fee: 0, monthly_fee: 0, price_note: "Se cotiza según módulos", recommended: false, published: true, position: 4, billing: "monthly", category: "General",
    features: [{ text: "Análisis de lo que necesitas", included: true }, { text: "Módulos a tu elección", included: true }, { text: "Instalación, adecuación y capacitación", included: true }, { text: "Soporte y garantía inicial", included: true }, { text: "Respaldo de la información", included: true }, { text: "Propuesta formal por escrito", included: true }] },
  { id: "f5", name: "Esencial", tagline: "Para comedores, cafeterías y negocios de una caja.", kind: "closed", setup_fee: 3500, monthly_fee: 550, price_note: null, recommended: false, published: true, position: 5, billing: "monthly", category: "Restaurantes",
    features: [{ text: "Carta con QR, alérgenos y agotados", included: true }, { text: "Caja, mesas y pantalla de cocina", included: true }, { text: "Cuenta dividida por platillo o en partes", included: true }, { text: "PIN y bitácora para anular, cuadre a ciegas", included: true }, { text: "Sigue funcionando sin internet en cada aparato", included: true }, { text: "Resumen de la noche por WhatsApp", included: true }, { text: "Tu marca: colores, letra y carta", included: true }] },
  { id: "f6", name: "Completo", tagline: "Para el restaurante que quiere ganar más con lo que ya vende.", kind: "closed", setup_fee: 7500, monthly_fee: 1050, price_note: null, recommended: false, published: true, position: 6, billing: "monthly", category: "Restaurantes",
    features: [{ text: "Todo lo del Esencial", included: true }, { text: "Radar antifraude por persona", included: true }, { text: "Ganancia por plato e ingeniería de menú", included: true }, { text: "Inventario: lo que debería haber contra lo que hay, merma y compra sugerida", included: true }, { text: "Pedidos propios por WhatsApp y a domicilio", included: true }, { text: "Lealtad, encuestas y reservas con anticipo", included: true }, { text: "Personal, IGSS y propinas por puntos", included: true }, { text: "Impuestos al día: semáforo, IVA y reporte para el contador", included: true }, { text: "Pregunta lo que quieras de tus números y el sistema te responde", included: true }] },
  { id: "f7", name: "Cadena", tagline: "Para dos o más sucursales. La activación es desde este monto.", kind: "closed", setup_fee: 15000, monthly_fee: 2100, price_note: null, recommended: false, published: true, position: 7, billing: "monthly", category: "Restaurantes",
    features: [{ text: "Todo lo del Completo", included: true }, { text: "Tablero de todas las sucursales", included: true }, { text: "Recetas y costos centralizados", included: true }, { text: "Compras consolidadas por proveedor", included: true }, { text: "Kit sin luz con servidor en cada local (el equipo va aparte)", included: true }, { text: "Roles por sucursal y gerente general", included: true }, { text: "Cada sucursal adicional: Q 800.00 al mes", included: true }] },
  { id: "f8", name: "Esencial", tagline: "Para empezar a recibir citas en línea sin perder ninguna.", kind: "closed", setup_fee: 2500, monthly_fee: 750, price_note: null, recommended: false, published: true, position: 8, billing: "monthly", category: "Salones de belleza",
    features: [{ text: "Página del salón con servicios y precios", included: true }, { text: "Reserva en línea las 24 horas", included: true }, { text: "Pase de cita con QR: confirmar, mover o cancelar", included: true }, { text: "Recordatorio de mañana por WhatsApp con un toque", included: true }, { text: "Agenda del día por estilista", included: true }, { text: "Ficha de clientas con historial", included: true }, { text: "Combos, sesiones y regalos que se venden en recepción", included: true }, { text: "Hasta 4 personas en el equipo", included: true }, { text: "Tarjeta de puntos (se agrega aparte)", included: false }] },
  { id: "f9", name: "Boutique", tagline: "Todo el salón en un solo lugar.", kind: "closed", setup_fee: 6500, monthly_fee: 1500, price_note: null, recommended: false, published: true, position: 9, billing: "monthly", category: "Salones de belleza",
    features: [{ text: "Todo lo del Esencial", included: true }, { text: "Estudio de diseño de uñas conectado a la cita", included: true }, { text: "Recepción en vivo: llegadas, espera, en servicio y por cobrar", included: true }, { text: "Cobro con propina, efectivo con cambio, transferencia y link", included: true }, { text: "Caja diaria con cuadre", included: true }, { text: "Ficha de belleza: fórmulas de color, pestañas, antes y después, firma", included: true }, { text: "Comisiones y pago del equipo", included: true }, { text: "Inventario que se descuenta solo", included: true }, { text: "Paquetes, membresías, tarjetas de regalo y puntos", included: true }, { text: "Reportes y exportar a Excel", included: true }, { text: "Pantalla para la TV de la sala", included: true }, { text: "Tarjeta de puntos web incluida", included: true }, { text: "Hasta 10 personas en el equipo", included: true }] },
  { id: "f10", name: "Signature", tagline: "Para salones con más de una sede o mucho volumen. Los montos son desde.", kind: "closed", setup_fee: 12000, monthly_fee: 2500, price_note: null, recommended: false, published: true, position: 10, billing: "monthly", category: "Salones de belleza",
    features: [{ text: "Todo lo del Boutique", included: true }, { text: "Pagos reales con tarjeta (Recurrente, BAC, NeoNet u otra)", included: true }, { text: "WhatsApp automático con la API oficial", included: true }, { text: "Varias sucursales", included: true }, { text: "Tablet de llegada para la clienta", included: true }, { text: "Tarjeta en Apple Wallet y Google Wallet incluida", included: true }, { text: "Equipo sin límite", included: true }, { text: "Capacitación en el salón", included: true }] },
];
export const FALLBACK_EXTRAS: Extra[] = [
  { id: "fe1", name: "Dominio propio (.com)", detail: "Tu cliente entra escribiendo tunegocio.com. Se registra a tu nombre y se paga al registrador; ronda los Q 150 al año.", amount: 150, period: "year", approx: true, published: true, position: 1 },
  { id: "fe2", name: "Tienda en línea", detail: "Se suma al Sistema completo: catálogo con carrito para que te compren desde tu página.", amount: 150, period: "month", approx: false, published: true, position: 2 },
  { id: "fe3", name: "Tarjeta de puntos", detail: "Tus clientes juntan sellos y puntos en una tarjeta web. Más Q 150.00 al mes.", amount: 1200, period: "once", approx: false, published: true, position: 3 },
  { id: "fe4", name: "Tarjeta en la Wallet del celular", detail: "La tarjeta de puntos en Apple Wallet y Google Wallet. Más Q 300.00 al mes y US$ 99.00 al año de la cuenta de Apple.", amount: 2800, period: "once", approx: false, published: true, position: 4 },
  { id: "fe5", name: "Tarjetas impresas con QR", detail: "Diseño y 100 tarjetas impresas para regalar o vender combos. Sin mensualidad.", amount: 900, period: "once", approx: false, published: true, position: 5 },
  { id: "fe6", name: "Carga de datos", detail: "Paso al sistema tus clientes, productos y precios para que empieces sin teclear todo.", amount: 400, period: "once", approx: false, published: true, position: 6 },
  { id: "fe7", name: "Capacitación extra", detail: "Otra sesión para enseñarle el sistema a tu equipo.", amount: 350, period: "once", approx: false, published: true, position: 7 },
  { id: "fe8", name: "Portafolio desde Facebook", detail: "Traigo tus fotos de Facebook a la galería de tu página.", amount: 300, period: "once", approx: false, published: true, position: 8 },
  { id: "fe9", name: "Factura electrónica FEL", detail: "Emites tus facturas desde el sistema, sin entrar a la SAT.", amount: 350, period: "month", approx: false, published: true, position: 9 },
];

// ───────── Seguimiento y pagos (página del cliente) ─────────
export function progressPct(ms: Pick<Milestone, "status">[] | undefined): number {
  if (!ms || ms.length === 0) return 0;
  const pts = ms.reduce((s, m) => s + (m.status === "done" ? 1 : m.status === "doing" ? 0.5 : 0), 0);
  return Math.round((pts / ms.length) * 100);
}
export const nextMilestone = (ms: Milestone[] | undefined) => ms?.find((m) => m.status === "doing") ?? ms?.find((m) => m.status === "todo");
export function paymentPlan(once: number, upfrontPct: number): { label: string; pct: number; amount: number }[] {
  if (!(once > 0)) return [];
  const pct = Math.min(100, Math.max(0, Math.round(upfrontPct)));
  if (pct >= 100) return [{ label: "Al confirmar", pct: 100, amount: r2(once) }];
  if (pct <= 0) return [{ label: "Al entregar", pct: 100, amount: r2(once) }];
  const first = r2((once * pct) / 100);
  return [{ label: "Al confirmar", pct, amount: first }, { label: "Al entregar", pct: 100 - pct, amount: r2(once - first) }];
}

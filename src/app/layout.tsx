import type { Metadata, Viewport } from "next";
import { Figtree, JetBrains_Mono, Sora } from "next/font/google";
import Script from "next/script";
import { site } from "@/lib/site";
import "./globals.css";
import "./mosaico.css";

const display = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const body = Figtree({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const code = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  display: "swap",
});

const title = "Monterroso Dev Studio — Páginas web y sistemas a tu medida";
const description =
  "Estudio de desarrollo en Guatemala. Diseñamos y programamos páginas web, paneles administrativos, Excel automatizado y ERP con tu color, tu logo y tu forma de trabajar.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "es_GT",
    alternateLocale: ["en_US"],
    siteName: site.name,
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#f7f2ea",
};

// Aplica idioma y paleta guardados antes de pintar, para evitar un parpadeo.
const prefsScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var l=localStorage.getItem('mds-lang');if(l==='en'||l==='es')d.lang=l;var p=localStorage.getItem('mds-palette');if(p==='eucalipto'||p==='eucanoche'||p==='crema'||p==='cielo'||p==='esmeralda'||p==='uva'||p==='oceano'||p==='cereza'||p==='perla'||p==='marino'||p==='medianoche'||p==='noche'||p==='abismo'||p==='ciruela'||p==='carbon'||p==='grafito')d.dataset.palette=p;}catch(e){}})();`;

// Chat del Asistente Monterroso (MyChatBot): carga su hoja de estilos y su script, y lo monta al terminar.
const mychatbotScript = `(function(){var b='https://storage.googleapis.com/mychatbot-widget-assets/v1/';var l=document.createElement('link');l.rel='stylesheet';l.href=b+'style.css';document.head.appendChild(l);var s=document.createElement('script');s.src=b+'widget.js';s.onload=function(){window.MyChatBot.mount('#my-chat-widget-container',{account_id:'63cb5aee-034d-43a5-99e8-cb89b4cd24cc',widget_id:'studiomonterroso',api_url:'https://api.mychatbot.app',assistant_name:'Asistente Monterroso',color:'#6F52E0',lang:'en',ad_widget_title:'',ad_widget_description:'',ad_popup_messages:[]});};document.body.appendChild(s);})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description,
  url: site.url,
  email: site.email,
  areaServed: ["GT", "Worldwide"],
  address: { "@type": "PostalAddress", addressCountry: "GT" },
  knowsAbout: ["Desarrollo web", "Paneles administrativos", "Excel y VBA", "ERP"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-palette="eucalipto"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${code.variable} h-full antialiased`}
    >
      <head>
        <Script id="prefs" strategy="beforeInteractive">
          {prefsScript}
        </Script>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-full"><div className="aurora" aria-hidden="true"><i /><i /><i /></div>{children}
        {/* Google (Tag Manager / Analytics): cuenta visitas. Solo en esta página pública. */}
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-NDV5S6G3" strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());`}
        </Script>
        {/* Chat del Asistente Monterroso (MyChatBot): atiende a prospectos sin dar precios. */}
        <div id="my-chat-widget-container" />
        <Script id="mychatbot-widget" strategy="afterInteractive">
          {mychatbotScript}
        </Script>
      </body>
    </html>
  );
}

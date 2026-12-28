import type { Metadata, Viewport } from "next";
import { Figtree, Gochi_Hand, JetBrains_Mono, Sora } from "next/font/google";
import Script from "next/script";
import { site } from "@/lib/site";
import "./globals.css";
import "./mosaico.css";
import "./portada.css";
import "./sistema.css";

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

const mano = Gochi_Hand({
  variable: "--font-mano",
  weight: "400",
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

const prefsScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var l=localStorage.getItem('mds-lang');if(l==='en'||l==='es')d.lang=l;var p=localStorage.getItem('mds-palette');if(p==='eucalipto'||p==='eucanoche'||p==='crema'||p==='cielo'||p==='esmeralda'||p==='uva'||p==='oceano'||p==='cereza'||p==='perla'||p==='marino'||p==='medianoche'||p==='noche'||p==='abismo'||p==='ciruela'||p==='carbon'||p==='grafito')d.dataset.palette=p;}catch(e){}})();`;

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
      className={`${display.variable} ${body.variable} ${code.variable} ${mano.variable} h-full antialiased`}
    >
      <head>
        <Script id="prefs" strategy="beforeInteractive">
          {prefsScript}
        </Script>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-full"><div className="aurora" aria-hidden="true"><i /><i /><i /></div>{children}
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-NDV5S6G3" strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());`}
        </Script>
      </body>
    </html>
  );
}

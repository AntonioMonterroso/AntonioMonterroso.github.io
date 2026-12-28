import { PrefsProvider } from "@/components/prefs";
import { MosaicoHeader } from "@/components/mosaico/header";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { RevealObserver } from "@/components/reveal-observer";
import { HeroPapel } from "@/components/mosaico/hero-papel";
import { MosaicoVitrina } from "@/components/mosaico/hero";
import { Servicios } from "@/components/sistema/servicios";
import { AMano } from "@/components/sistema/a-mano";
import { Proceso } from "@/components/sistema/proceso";
import { Propuesta } from "@/components/sistema/propuesta";
import { Incluye } from "@/components/sistema/incluye";
import { Estudio } from "@/components/sistema/estudio";
import { Preguntas } from "@/components/sistema/preguntas";
import { Contacto } from "@/components/sistema/contacto";
import { Pie } from "@/components/sistema/pie";

export function Landing() {
  return (
    <PrefsProvider>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-[var(--snow)] px-4 py-2 text-[var(--ink)] focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Saltar al contenido
      </a>
      <MosaicoHeader />
      <main id="main" className="mo">
        <HeroPapel />
        <MosaicoVitrina />
        <Servicios />
        <AMano />
        <Proceso />
        <Propuesta />
        <Incluye />
        <Estudio />
        <Preguntas />
        <Contacto />
      </main>
      <Pie />
      <WhatsAppFab />
      <RevealObserver />
    </PrefsProvider>
  );
}

import { PrefsProvider } from "@/components/prefs";
import { MosaicoHeader } from "@/components/mosaico/header";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { RevealObserver } from "@/components/reveal-observer";
import { MosaicoHero } from "@/components/mosaico/hero";
import { MosaicoServices } from "@/components/mosaico/services";
import { MosaicoWork } from "@/components/mosaico/work";
import { MosaicoFooter } from "@/components/mosaico/footer";
import { MosaicoIncluye } from "@/components/mosaico/incluye";
import { MosaicoFaq } from "@/components/mosaico/faq";
import { MosaicoContact, MosaicoPricing, MosaicoProcess, MosaicoValues } from "@/components/mosaico/rest";

/** La página completa en bloques (Mosaico). */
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
        <MosaicoHero />
        <MosaicoServices />
        <MosaicoWork />
        <MosaicoProcess />
        <MosaicoPricing />
        <MosaicoIncluye />
        <MosaicoValues />
        <MosaicoFaq />
        <MosaicoContact />
      </main>
      <MosaicoFooter />
      <WhatsAppFab />
      <RevealObserver />
    </PrefsProvider>
  );
}

import { PrefsProvider } from "@/components/prefs";
import { MosaicoHeader } from "@/components/mosaico/header";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { ChatAsistente } from "@/components/chat-asistente";
import { RevealObserver } from "@/components/reveal-observer";
import { MosaicoHero, MosaicoVitrina } from "@/components/mosaico/hero";
import { MosaicoServices } from "@/components/mosaico/services";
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
        <MosaicoVitrina />
        <MosaicoServices />
        <MosaicoProcess />
        <MosaicoPricing />
        <MosaicoIncluye />
        <MosaicoValues />
        <MosaicoFaq />
        <MosaicoContact />
      </main>
      <MosaicoFooter />
      <WhatsAppFab />
      <ChatAsistente />
      <RevealObserver />
    </PrefsProvider>
  );
}

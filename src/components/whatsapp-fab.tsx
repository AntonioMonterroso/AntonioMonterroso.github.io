"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { useT } from "@/components/prefs";

export function WhatsAppFab() {
  const t = useT();
  const [inHero, setInHero] = useState(true);
  const [inContact, setInContact] = useState(false);
  const [readingDown, setReadingDown] = useState(false);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setReadingDown(mobile.matches && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    const contact = document.getElementById("contacto");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) setInHero(e.isIntersecting);
        if (e.target === contact) setInContact(e.isIntersecting);
      }
    }, { threshold: 0.15 });
    if (hero) io.observe(hero);
    if (contact) io.observe(contact);
    return () => io.disconnect();
  }, []);

  if (!site.whatsapp) return null;
  const hidden = inHero || inContact || readingDown;
  return (
    <a
      href={whatsappLink(t("Hola, me interesa cotizar un proyecto.", "Hi, I'd like a quote for a project."))}
      target="_blank"
      rel="noreferrer"
      className="wa-fab"
      data-hidden={hidden}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      aria-label={t("Escríbenos por WhatsApp", "Message us on WhatsApp")}
    >
      <MessageCircle className="size-6" aria-hidden="true" />
    </a>
  );
}

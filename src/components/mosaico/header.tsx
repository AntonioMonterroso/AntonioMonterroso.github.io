"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, MessageCircle, Palette, X } from "lucide-react";
import { basePath, whatsappLink } from "@/lib/site";
import { openPricing } from "@/lib/pricing-nav";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { LangToggle, PaletteSwitcher } from "@/components/palette-switcher";
import { useT } from "@/components/prefs";
import { T } from "@/components/t";
import { PricingLink } from "@/components/pricing-link";
import { Logo } from "@/components/site-header";

const links = [
  { href: "#servicios", es: "Servicios", en: "Services" },
  { href: "#proceso", es: "Proceso", en: "Process" },
  { href: "#precios", es: "Propuestas", en: "Proposals" },
  { href: "#estudio", es: "El estudio", en: "Studio" },
];

/** Botón «Colores» con el selector de paletas e idioma en una ventanita que sale del botón. */
function ColorsMenu() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [open]);

  return (
    <div className="mh-colors" ref={box}>
      <button type="button" className="mh-chip" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen((v) => !v)}>
        <Palette className="size-4" aria-hidden="true" />
        <span><T es="Colores" en="Colors" /></span>
      </button>
      <div className="mh-pop" role="dialog" aria-label={t("Colores e idioma", "Colors and language")} data-open={open || undefined} inert={!open}>
        <p className="mh-pop-title"><T es="Prueba la página con otros colores" en="Try the page in other colors" /></p>
        <PaletteSwitcher size="lg" className="mh-pop-list" />
        <div className="mh-pop-foot">
          <span><T es="Idioma" en="Language" /></span>
          <LangToggle />
        </div>
      </div>
    </div>
  );
}

export function MosaicoHeader() {
  const t = useT();
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const ids = [...links.map((l) => l.href.slice(1)), "contacto"];
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) setActive(e.target.id); }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((el) => io.observe(el));
    const hero = document.getElementById("inicio");
    const heroIo = new IntersectionObserver(([e]) => e.isIntersecting && setActive(null), { rootMargin: "-45% 0px -50% 0px" });
    if (hero) heroIo.observe(hero);
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); heroIo.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <header className="mh" data-scrolled={scrolled}>
      <div className="mh-bar">
        <Logo />
        <nav aria-label={t("Principal", "Main")} className="mh-nav">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} aria-current={active === l.href.slice(1) ? "true" : undefined}><T es={l.es} en={l.en} /></a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mh-right">
          <ColorsMenu />
          <PricingLink tab="propuesta" className="mo-btn mo-btn-solid mh-cta">
            <T es="Cotizar" en="Get a quote" />
            <span className="mo-btn-round"><ArrowRight className="size-4" aria-hidden="true" /></span>
          </PricingLink>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <button type="button" className="mh-burger" aria-label={t("Abrir menú", "Open menu")}>
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              showCloseButton={false}
              onOpenAutoFocus={(e) => { e.preventDefault(); (e.currentTarget as HTMLElement).focus(); }}
              className="mm outline-none"
            >
              <span className="mm-glyph-box" aria-hidden="true">
                <span className="mm-glyph">
                  <img src={`${basePath}/images/logo-m.png`} width={480} height={387} alt="" />
                </span>
              </span>
              <div className="mm-top">
                <span className="mm-brand">
                  <span className="mm-logo" aria-hidden="true">
                    <img src={`${basePath}/images/logo-m.png`} width={480} height={387} alt="" />
                  </span>
                  <span className="mm-name">Monterroso<br />Dev Studio</span>
                </span>
                <SheetClose asChild>
                  <button type="button" className="mm-close" aria-label={t("Cerrar menú", "Close menu")}>
                    <X className="size-5" aria-hidden="true" />
                  </button>
                </SheetClose>
              </div>
              <SheetTitle className="sr-only">{t("Menú", "Menu")}</SheetTitle>
              <nav aria-label={t("Móvil", "Mobile")} className="mm-nav">
                <ol>
                  {[...links, { href: "#contacto", es: "Contacto", en: "Contact" }].map((l, i) => (
                    <li key={l.href} className="sheet-item" style={{ ["--i" as string]: i }}>
                      <SheetClose asChild>
                        <a href={l.href} className="mm-link">
                          <span className="mm-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                          <span className="mm-t"><T es={l.es} en={l.en} /></span>
                          <ArrowRight className="mm-arrow size-5" aria-hidden="true" />
                        </a>
                      </SheetClose>
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="mm-actions sheet-item" style={{ ["--i" as string]: 6 }}>
                <a
                  href="#precios"
                  className="mm-btn mm-btn-solid"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    setTimeout(() => openPricing("propuesta"), 280);
                  }}
                >
                  <T es="Cotizar" en="Get a quote" />
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mm-btn mm-btn-line">
                  <MessageCircle className="size-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
              <div className="mm-foot sheet-item" style={{ ["--i" as string]: 7 }}>
                <PaletteSwitcher className="mm-swatches" />
                <LangToggle />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

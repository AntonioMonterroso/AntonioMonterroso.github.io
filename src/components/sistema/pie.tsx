"use client";

import { useT } from "@/components/prefs";
import { site } from "@/lib/site";

const links: [string, string, string][] = [
  ["#servicios", "Servicios", "Services"],
  ["#proceso", "Proceso", "Process"],
  ["#precios", "Propuestas", "Proposals"],
  ["#incluye", "Qué incluye", "What's included"],
  ["#preguntas", "Preguntas", "Questions"],
  ["#contacto", "Contacto", "Contact"],
];

export function Pie() {
  const t = useT();
  return (
    <footer className="ss ss-pie">
      <div className="ss-an">
        <div><strong>{site.name}</strong><p>{t("Páginas web y sistemas a la medida, hechos en Guatemala.", "Custom websites and systems, made in Guatemala.")}</p></div>
        <nav aria-label={t("Pie de página", "Footer")}>
          {links.map(([href, es, en]) => <a key={href} href={href}>{t(es, en)}</a>)}
          {site.social.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}
          {site.github ? <a href={site.github} target="_blank" rel="noreferrer">GitHub</a> : null}
        </nav>
        <small>© {new Date().getFullYear()} {site.name}</small>
      </div>
    </footer>
  );
}

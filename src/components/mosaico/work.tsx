"use client";

import { useState } from "react";
import { usePrefs, useT } from "@/components/prefs";
import { Split } from "@/components/split";
import { Segmented } from "@/components/segmented";
import { projects } from "@/lib/site";

type Cat = "todos" | "web" | "panel" | "erp" | "esp";

const filters: { id: Cat; es: string; en: string }[] = [
  { id: "todos", es: "Todos", en: "All" },
  { id: "web", es: "Webs", en: "Websites" },
  { id: "panel", es: "Paneles", en: "Panels" },
  { id: "erp", es: "ERP", en: "ERP" },
  { id: "esp", es: "Especializados", en: "Specialized" },
];

const catName: Record<Exclude<Cat, "todos">, { es: string; en: string }> = {
  web: { es: "Web", en: "Web" },
  panel: { es: "Panel", en: "Panel" },
  erp: { es: "ERP", en: "ERP" },
  esp: { es: "Especializado", en: "Specialized" },
};

const future = {
  es: ["clínicas y consultorios", "colegios y academias", "constructoras", "tiendas en línea", "transporte y logística", "bienes raíces", "el tuyo"],
  en: ["clinics", "schools and academies", "construction", "online stores", "transport and logistics", "real estate", "yours"],
};

function spans(n: number) {
  const out = [6, 3, 3];
  const rest = Math.max(0, n - 3);
  const full = rest - (rest % 4);
  for (let i = 0; i < full; i++) out.push(3);
  const k = rest % 4;
  for (let i = 0; i < k; i++) out.push(12 / k);
  return out.slice(0, n);
}

export function MosaicoWork() {
  const [cat, setCat] = useState<Cat>("todos");
  const { lang } = usePrefs();
  const t = useT();

  return (
    <section id="trabajos" className="mo-sec" aria-labelledby="trabajos-title">
      <div className="mo-grid">
        <header className="mo-head mo-s-12 mo-head-row">
          <div>
            <p className="mo-kicker" data-reveal>{t("Trabajos", "Work")}</p>
            <h2 id="trabajos-title" className="mo-h2" data-reveal="lines">
              <Split text={t("Parte del trabajo que ya entregamos.", "Some of the work we have already delivered.")} mark={t("entregamos", "delivered")} />
            </h2>
            <p className="mo-note" data-reveal style={{ ["--d" as string]: "120ms" }}>{t("Con permiso de nuestros clientes", "Shared with our clients' permission")}</p>
          </div>
          <div data-reveal>
            <Segmented
              label={t("Filtrar por tipo", "Filter by type")}
              options={filters.map((f) => ({ id: f.id, label: lang === "en" ? f.en : f.es }))}
              value={cat}
              onChange={setCat}
              className="mo-filters"
              itemClassName="mo-filter"
              activeClassName="mo-filter-on"
            />
          </div>
        </header>

        {projects.map((p, i, all) => {
          const sp = spans(all.length)[i];
          const dim = cat !== "todos" && p.cat !== cat;
          return (
            <article
              key={p.name.es}
              className={`mo-tile mo-proj mo-s-${sp} ${i === 0 ? "mo-proj-big" : ""}`}
              data-dim={dim}
              aria-hidden={dim || undefined}
              data-reveal
              data-spot
              data-tilt
              style={{ ["--d" as string]: `${(i % 4) * 50}ms` }}
            >
              <span className="mo-chip">{lang === "en" ? catName[p.cat].en : catName[p.cat].es}</span>
              <h3 className="mo-h4">{lang === "en" ? p.name.en : p.name.es}</h3>
              <p>{lang === "en" ? p.body.en : p.body.es}</p>
            </article>
          );
        })}

        <div className="mo-tile mo-s-12 mo-future" data-reveal>
          <p className="mo-kicker">{t("Rubros que vienen", "Industries up next")}</p>
          <ul>
            {future[lang].map((f, i) => (
              <li key={f} className={i === future[lang].length - 1 ? "mo-accent" : undefined}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

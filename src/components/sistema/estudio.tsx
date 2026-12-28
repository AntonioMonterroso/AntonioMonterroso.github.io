"use client";

import Image from "next/image";
import { useT } from "@/components/prefs";
import { values } from "@/components/values";
import { laptopEntrega } from "@/lib/images";

export function Estudio() {
  const t = useT();
  return (
    <section id="estudio" className="ss ss-estudio" aria-labelledby="estudio-title">
      <div className="ss-an">
        <h2 id="estudio-title">{t("Lo que no cambia de un proyecto a otro.", "What stays the same on every project.")}</h2>
        <div className="ss-estu">
          <Image src={laptopEntrega.src} width={laptopEntrega.width} height={laptopEntrega.height} alt={t("Laptop abierta sobre una mesa de madera mostrando una página web, junto a una planta", "Open laptop on a wooden table showing a website, next to a plant")} sizes="(min-width: 900px) 42vw, 100vw" />
          <ul>{values.map((v) => <li key={v.title.es}><h3>{t(v.title.es, v.title.en)}</h3><p>{t(v.body.es, v.body.en)}</p></li>)}</ul>
        </div>
      </div>
    </section>
  );
}

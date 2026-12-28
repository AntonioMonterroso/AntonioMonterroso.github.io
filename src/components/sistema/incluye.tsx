"use client";

import { useState, type CSSProperties } from "react";
import { useT } from "@/components/prefs";

const colores = [
  { c: "#e3c58f", es: "Dorado", en: "Gold" },
  { c: "#a9cdbf", es: "Eucalipto", en: "Eucalyptus" },
  { c: "#e9b3a6", es: "Coral", en: "Coral" },
  { c: "#b9cde6", es: "Celeste", en: "Sky blue" },
];

export function Incluye() {
  const t = useT();
  const [color, setColor] = useState(0);
  const [ingles, setIngles] = useState(false);
  const resto = [
    [t("Te enseñamos a usarlo", "We show you how to use it"), t("Una capacitación para ti y tu equipo al entregar.", "Training for you and your team at handoff.")],
    [t("Seguimos a la mano", "We stick around"), t("Ajustes y mejoras después de publicar.", "Tweaks and improvements after launch.")],
    [t("Tus datos son tuyos", "Your data is yours"), t("Tu propia instalación y tu propia base de datos.", "Your own install and your own database.")],
    [t("WhatsApp y correo", "WhatsApp and email"), t("Formularios y avisos que te llegan donde ya trabajas.", "Forms and alerts that reach you where you already work.")],
  ];
  return (
    <section id="incluye" className="ss ss-incluye" aria-labelledby="incluye-title" style={{ "--mk": colores[color].c } as CSSProperties}>
      <div className="ss-an">
        <div className="ss-cab">
          <h2 id="incluye-title">{t("Todo lo que necesitas para arrancar.", "Everything you need to get going.")}</h2>
          <p className="ss-lead">{t("Cada proyecto se arma a tu medida, pero estas cosas vienen siempre con nosotros.", "Every project is built to fit, but these always come with us.")}</p>
        </div>
        <div className="ss-be">
          <article className="ss-t ss-t1">
            <span className="ss-gr">{t("Tu marca", "Your brand")}</span>
            <div className="ss-fila ss-baja">
              <div><h3>{t("Diseño con tu marca", "Designed around your brand")}</h3><p>{t("Tu color, tu logo y tu letra desde el primer boceto.", "Your colors, logo and type from the first sketch.")}</p></div>
              <div className="ss-mus" role="group" aria-label={t("Probar un color", "Try a color")}>
                {colores.map((x, i) => {
                  const nombre = t(`Probar ${x.es.toLowerCase()}`, `Try ${x.en.toLowerCase()}`);
                  return <button key={x.c} type="button" aria-pressed={i === color} aria-label={nombre} title={nombre} style={{ background: x.c }} onClick={() => setColor(i)} />;
                })}
              </div>
            </div>
          </article>
          <article className="ss-t ss-t2">
            <div className="ss-ap" aria-hidden="true"><i /><i /><i /></div>
            <div><h3>{t("En celular, tablet y compu", "Phone, tablet and desktop")}</h3><p>{t("Lo pruebas en tus propios aparatos antes de entregar.", "You try it on your own devices before launch.")}</p></div>
          </article>
          <article className="ss-t ss-t3">
            <div className="ss-url">{t("tunegocio.com", "yourbusiness.com")}</div>
            <div><h3>{t("Dominio y publicación", "Domain and launch")}</h3><p>{t("Te ayudamos a tener tu dirección web y dejarla en línea.", "We help you get your web address and put it online.")}</p></div>
          </article>
          <article className="ss-t ss-t4">
            <div className="ss-idi">
              <span key={String(ingles)} className="ss-gr ss-nu" lang={ingles ? "en" : "es"}>{ingles ? "Welcome" : "Bienvenidos"}</span>
              <button type="button" title={t("Cambiar el idioma del saludo", "Switch the greeting's language")} onClick={() => setIngles((v) => !v)}>{ingles ? "Español" : "English"}</button>
            </div>
            <div><h3>{t("Español e inglés", "Spanish and English")}</h3><p>{t("Si tus clientes hablan los dos idiomas.", "If your customers speak both languages.")}</p></div>
          </article>
          <div className="ss-mas4">{resto.map(([a, b]) => <div key={a}><h3>{a}</h3><p>{b}</p></div>)}</div>
        </div>
      </div>
    </section>
  );
}

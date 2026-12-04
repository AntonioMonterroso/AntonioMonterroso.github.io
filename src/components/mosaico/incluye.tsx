import { Globe, GraduationCap, KeyRound, LifeBuoy, MessageCircle, Palette, Smartphone, Languages } from "lucide-react";
import { T } from "@/components/t";
import { Split } from "@/components/split";
import { SectionHead } from "@/components/mosaico/section-head";

const items = [
  { icon: Palette, es: ["Diseño con tu marca", "Tu color, tu logo y tu letra desde el primer boceto."], en: ["Designed around your brand", "Your colors, logo and type from the first sketch."] },
  { icon: Smartphone, es: ["En celular, tablet y compu", "Lo pruebas en tus propios aparatos antes de entregar."], en: ["Phone, tablet and desktop", "You try it on your own devices before launch."] },
  { icon: Globe, es: ["Dominio y publicación", "Te ayudamos a tener tu dirección web y dejarla en línea."], en: ["Domain and launch", "We help you get your web address and put it online."] },
  { icon: GraduationCap, es: ["Te enseñamos a usarlo", "Una capacitación para ti y tu equipo al entregar."], en: ["We show you how to use it", "Training for you and your team at handoff."] },
  { icon: LifeBuoy, es: ["Seguimos a la mano", "Ajustes y mejoras después de publicar."], en: ["We stick around", "Tweaks and improvements after launch."] },
  { icon: KeyRound, es: ["Tus datos son tuyos", "Tu propia instalación y tu propia base de datos."], en: ["Your data is yours", "Your own install and your own database."] },
  { icon: MessageCircle, es: ["WhatsApp y correo", "Formularios y avisos que te llegan donde ya trabajas."], en: ["WhatsApp and email", "Forms and alerts that reach you where you already work."] },
  { icon: Languages, es: ["Español e inglés", "Si tus clientes hablan los dos idiomas."], en: ["Spanish and English", "If your customers speak both languages."] },
];

export function MosaicoIncluye() {
  return (
    <section id="incluye" className="mo-sec mo-band" aria-labelledby="incluye-title">
      <div className="mo-grid">
        <SectionHead
          id="incluye-title"
          kicker={<T es="Qué incluye" en="What's included" />}
          title={<T es={<Split text="Todo lo que necesitas para arrancar." mark="arrancar" />} en={<Split text="Everything you need to get going." mark="going" />} />}
          aside={
            <p className="mo-lead">
              <T es="Cada proyecto se arma a tu medida, pero estas cosas vienen siempre con nosotros." en="Every project is built to fit, but these always come with us." />
            </p>
          }
        />
        {items.map((it, i) => {
          const Icon = it.icon;
          return (
            <article key={it.es[0]} className={`mo-tile mo-inc mo-s-3 ${i === 0 ? "mo-inverse" : ""} ${i === 5 ? "mo-accent" : ""}`} data-reveal style={{ ["--d" as string]: `${(i % 4) * 60}ms` }}>
              <span className="mo-inc-ico"><Icon className="size-5" aria-hidden="true" /></span>
              <h3 className="mo-h4"><T es={it.es[0]} en={it.en[0]} /></h3>
              <p><T es={it.es[1]} en={it.en[1]} /></p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

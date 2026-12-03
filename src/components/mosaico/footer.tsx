import { T } from "@/components/t";
import { Logo } from "@/components/site-header";
import { site } from "@/lib/site";

const links: [string, string, string][] = [
  ["#servicios", "Servicios", "Services"],
  ["#trabajos", "Trabajos", "Work"],
  ["#proceso", "Proceso", "Process"],
  ["#precios", "Precios", "Pricing"],
  ["#incluye", "Qué incluye", "What's included"],
  ["#preguntas", "Preguntas", "Questions"],
  ["#contacto", "Contacto", "Contact"],
];

export function MosaicoFooter() {
  return (
    <footer className="mo-sec mo-footer">
      <div className="mo-grid">
        <div className="mo-tile mo-s-12 mo-foot">
          <div className="mo-foot-brand">
            <Logo />
            <p className="mo-muted"><T es="Páginas web y sistemas a la medida, hechos en Guatemala." en="Custom websites and systems, made in Guatemala." /></p>
          </div>
          <nav aria-label="Pie de página / Footer">
            <ul className="mo-foot-links">
              {links.map(([href, es, en]) => (
                <li key={href}><a href={href} className="nav-link"><T es={es} en={en} /></a></li>
              ))}
              {site.social.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noreferrer" className="nav-link">{s.label}</a></li>
              ))}
              {site.github ? <li><a href={site.github} target="_blank" rel="noreferrer" className="nav-link">GitHub ↗</a></li> : null}
            </ul>
          </nav>
          <p className="mo-foot-copy">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}

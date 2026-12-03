import type { ReactNode } from "react";

/** Encabezado igual en todas las secciones: etiqueta y título a la izquierda, texto (o controles) a la derecha. */
export function SectionHead({ id, kicker, title, aside }: { id?: string; kicker: ReactNode; title: ReactNode; aside?: ReactNode }) {
  return (
    <header className="mo-head mo-s-12">
      <div className="mo-head-main">
        <p className="mo-kicker" data-reveal>{kicker}</p>
        <h2 id={id} className="mo-h2" data-reveal="lines">{title}</h2>
      </div>
      {aside ? <div className="mo-head-aside" data-reveal style={{ ["--d" as string]: "120ms" }}>{aside}</div> : null}
    </header>
  );
}

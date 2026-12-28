"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "@/components/prefs";
import { useVista } from "@/components/sistema/vista";
import { sistema } from "@/lib/site";

export function AMano() {
  const t = useT();
  const [ref, visto] = useVista<HTMLDivElement>();
  const [on, setOn] = useState<boolean[]>(() => sistema.aMano.map(() => false));
  const tocado = useRef(false);

  useEffect(() => {
    if (!visto) return;
    const relojes = sistema.aMano.slice(0, -1).map((_, i) =>
      setTimeout(() => {
        if (!tocado.current) setOn((l) => l.map((v, j) => v || j === i));
      }, 700 + i * 420),
    );
    return () => relojes.forEach(clearTimeout);
  }, [visto]);

  const cambiar = (i: number) => {
    tocado.current = true;
    setOn((l) => l.map((v, j) => (j === i ? !v : v)));
  };
  const listas = on.filter(Boolean).length;

  return (
    <section className="ss ss-manual" aria-labelledby="mano-title">
      <div className="ss-an" ref={ref}>
        <div className="ss-mh">
          <h2 id="mano-title">{t("Lo que hoy haces a mano.", "Whatever you still do by hand.")}</h2>
          <p className="ss-cta" aria-live="polite">{t(`${listas} de ${on.length} ya se hacen solas`, `${listas} of ${on.length} now run on their own`)}</p>
        </div>
        <ul className="ss-int">
          {sistema.aMano.map((x, i) => (
            <li key={x.antes.es}>
              <button type="button" role="switch" aria-checked={on[i]} aria-label={`${t(x.antes.es, x.antes.en)}: ${t(x.ahora.es, x.ahora.en)}`} title={on[i] ? t("Volver a hacerlo a mano", "Go back to doing it by hand") : t("Que se haga solo", "Let it run on its own")} onClick={() => cambiar(i)}>
                <span className="ss-pal"><span>{t(x.antes.es, x.antes.en)}</span><em>{t(x.ahora.es, x.ahora.en)}</em></span>
                <span className="ss-sw"><i /></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

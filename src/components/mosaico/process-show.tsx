"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { BadgeCheck, Check, FileSignature, Laptop, MessageCircle, Phone, Rocket, Smartphone, Tablet } from "lucide-react";
import { steps } from "@/components/process";
import { usePrefs } from "@/components/prefs";

const STEP = 5200;
const st = (i: number) => ({ ["--i" as string]: i }) as CSSProperties;

const screens: { url: string; draw: () => ReactNode }[] = [
  {
    url: "Llamada con tu negocio",
    draw: () => (
      <div className="ps-call">
        <div className="ps-faces lv-in" style={st(0)}>
          <span><Phone size={16} aria-hidden /></span>
          <i className="ps-wave" />
          <span className="ps-face-b" />
        </div>
        <div className="ps-chat">
          {["l", "r", "l", "r"].map((side, k) => (
            <span key={k} className={`ps-bubble ps-${side} lv-in`} style={st(1 + k)}><span className="lv-bar" /></span>
          ))}
        </div>
      </div>
    ),
  },
  {
    url: "Diseño de tu proyecto",
    draw: () => (
      <div className="ps-design">
        <div className="ps-tools lv-in" style={st(0)}>
          <span className="ps-aa">Aa</span>
          {[0, 1, 2, 3].map((k) => <i key={k} className={`ps-sw ps-sw-${k}`} />)}
        </div>
        <div className="ps-frames">
          {[0, 1, 2].map((k) => (
            <div key={k} className="ps-frame lv-in" style={st(1 + k)}>
              <i />
              <span className="lv-bar" />
              <span className="lv-bar lv-bar-sm" />
              <b />
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    url: "Propuesta por escrito",
    draw: () => (
      <div className="lv-rep">
        <div className="lv-doc lv-in" style={st(0)}>
          <div className="lv-doc-head"><FileSignature size={14} aria-hidden /><span className="lv-bar lv-bar-sm" /></div>
          {[0, 1, 2, 3].map((k) => (
            <div key={k} className="ps-li lv-in" style={st(1 + k)}><Check size={12} aria-hidden /><span className="lv-bar" /></div>
          ))}
        </div>
        <span className="lv-pill lv-in" style={st(6)}><Check size={12} aria-hidden /> Aprobar</span>
      </div>
    ),
  },
  {
    url: "Avances del proyecto",
    draw: () => (
      <div className="ps-build">
        {[100, 100, 64].map((w, k) => (
          <div key={k} className="ps-stage lv-in" style={st(k)}>
            <span className="lv-bar lv-bar-sm" />
            <i><em style={{ ["--w" as string]: `${w}%`, ["--i" as string]: k } as CSSProperties} /></i>
            <b>{w === 100 ? <Check size={12} aria-hidden /> : null}</b>
          </div>
        ))}
        <div className="ps-devices lv-in" style={st(4)}>
          <Smartphone size={18} aria-hidden />
          <Tablet size={20} aria-hidden />
          <Laptop size={24} aria-hidden />
        </div>
      </div>
    ),
  },
  {
    url: "tuempresa.com",
    draw: () => (
      <div className="ps-live">
        <div className="ps-launch lv-in" style={st(0)}>
          <span className="ps-rocket"><Rocket size={22} aria-hidden /></span>
          <b><BadgeCheck size={14} aria-hidden /> Publicado</b>
        </div>
        <div className="ps-support lv-in" style={st(2)}>
          <MessageCircle size={14} aria-hidden />
          <span className="lv-bar" />
        </div>
      </div>
    ),
  },
];

export function ProcessShow() {
  const { lang } = usePrefs();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const resume = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView) return;
    const id = setTimeout(() => setI((n) => (n + 1) % steps.length), STEP);
    return () => clearTimeout(id);
  }, [i, paused, inView]);

  useEffect(() => () => { if (resume.current) clearTimeout(resume.current); }, []);

  const pick = (k: number) => {
    setI(k);
    setPaused(true);
    if (resume.current) clearTimeout(resume.current);
    resume.current = setTimeout(() => setPaused(false), 14000);
  };

  const sc = screens[i];
  const running = !paused && inView;
  return (
    <div className="ps mo-s-12" ref={box} style={{ ["--step" as string]: `${STEP}ms` }}>
      <figure className="mo-tile ps-screen" aria-label={lang === "en" ? "The current step on screen" : "El paso en pantalla"}>
        <div className="lv-chrome">
          <span className="lv-dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="lv-url">{sc.url}</span>
          <span className="ps-count">{String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</span>
        </div>
        <div className="lv-stage ps-stage-box" key={i}>{sc.draw()}</div>
      </figure>
      <ol className="mo-steps ps-steps">
        {steps.map((s, k) => {
          const on = k === i;
          return (
            <li key={s.title.es}>
              <button type="button" className="mo-tile mo-step ps-step" aria-current={on ? "step" : undefined} data-on={on || undefined} onClick={() => pick(k)}>
                <span className="mo-step-n">{String(k + 1).padStart(2, "0")}</span>
                <span className="ps-step-txt">
                  <span className="mo-h4">{lang === "en" ? s.title.en : s.title.es}</span>
                  <span className="ps-step-p">{lang === "en" ? s.body.en : s.body.es}</span>
                </span>
                <span className="ps-progress" aria-hidden="true">
                  {on ? <i key={`${k}-${running}`} data-run={running || undefined} /> : null}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

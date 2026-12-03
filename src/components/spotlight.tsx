"use client";

import { useEffect } from "react";

/**
 * Mueve el foco de luz de los bloques [data-spot] hacia el cursor y, en los que llevan
 * [data-tilt], los inclina un poco hacia él. Solo con mouse y sin «reducir movimiento».
 */
export function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const tilt = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let last: HTMLElement | null = null;
    const reset = (el: HTMLElement | null) => {
      if (el) el.style.transform = "";
    };
    const move = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-spot]") ?? null;
      if (el !== last) {
        reset(last);
        last = el;
      }
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      if (tilt && el.hasAttribute("data-tilt") && el.hasAttribute("data-visible")) {
        if (!el.dataset.tiltOn) {
          el.dataset.tiltOn = "1";
          el.style.transition = "transform 220ms cubic-bezier(0.23, 1, 0.32, 1), border-color 200ms ease";
        }
        const rx = (0.5 - y / r.height) * 3;
        const ry = (x / r.width - 0.5) * 3;
        el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
      }
    };
    const leave = () => {
      reset(last);
      last = null;
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);
  return null;
}

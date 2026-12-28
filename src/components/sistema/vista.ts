"use client";

import { useEffect, useRef, useState } from "react";

export function useVista<E extends HTMLElement>() {
  const ref = useRef<E>(null);
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setVisto(true);
        io.disconnect();
      },
      { threshold: 0.15, rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visto] as const;
}

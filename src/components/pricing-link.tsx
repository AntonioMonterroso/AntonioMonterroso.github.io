"use client";

import type { CSSProperties, ReactNode } from "react";
import { openPricing, type PricingTab } from "@/lib/pricing-nav";

export function PricingLink({ tab = "propuesta", className, style, children }: { tab?: PricingTab; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <a
      href="#precios"
      className={className}
      style={style}
      onClick={(e) => {
        e.preventDefault();
        openPricing(tab);
      }}
    >
      {children}
    </a>
  );
}

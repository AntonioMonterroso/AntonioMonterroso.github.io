import type { ReactNode } from "react";

export function T({ es, en }: { es: ReactNode; en: ReactNode }) {
  return (
    <>
      <span className="l-es">{es}</span>
      <span className="l-en" lang="en">
        {en}
      </span>
    </>
  );
}

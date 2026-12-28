import { Fragment } from "react";

export function Split({ text, mark }: { text: string; mark?: string }) {
  const words = text.split(" ");
  const clean = (w: string) => w.replace(/[.,;:!?¿¡]/g, "").toLowerCase();
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          {mark && clean(w) === mark.toLowerCase() ? (
            <span className="w w-mark">
              <span>{w}</span>
              <svg className="scribble" viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 9.5C22 4.5 46 3.8 70 5.6c9 .7 18 1.8 27 3.6" pathLength={1} />
              </svg>
            </span>
          ) : (
            <span className="w">
              <span>{w}</span>
            </span>
          )}
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

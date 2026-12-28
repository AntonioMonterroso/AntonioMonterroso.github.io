import { Vitrina } from "@/components/mosaico/vitrina";

export function MosaicoVitrina() {
  return (
    <section className="ss-vitrina" aria-label="Lo que hacemos">
      <div className="mo-grid">
        <div className="mo-tile mo-t-vitrina hero-fade" style={{ ["--d" as string]: "380ms" }}>
          <Vitrina />
        </div>
      </div>
    </section>
  );
}

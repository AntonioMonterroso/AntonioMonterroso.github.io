import { T } from "@/components/t";
import { CtaPicker } from "@/components/mosaico/cta-picker";
import { Vitrina } from "@/components/mosaico/vitrina";

export function MosaicoVitrina() {
  return (
    <section className="mo-sec mo-band mo-band-full" aria-label="Lo que hacemos">
      <div className="mo-grid">
        <div className="mo-tile mo-t-vitrina hero-fade" style={{ ["--d" as string]: "380ms" }}>
          <Vitrina />
        </div>

        <div className="mo-tile mo-t-cta mo-accent" data-reveal>
          <div>
            <h2 className="mo-h3"><T es="Hagamos realidad tu idea." en="Let's make your idea real." /></h2>
            <p><T es="Elige qué necesitas y te preparamos una propuesta." en="Pick what you need and we'll prepare a proposal." /></p>
          </div>
          <CtaPicker />
        </div>
      </div>
    </section>
  );
}

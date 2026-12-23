import { suites } from "@/lib/data";
import { MaskLines } from "../Reveal";
import SuiteCard from "../suite-card";

export default function SuitesShowcase() {
  return (
    <section className="suites-showcase" id="suites" data-nav="dark">
      <div className="suites-head wrap">
        <span className="chip chip--outline suites-head__chip">9 Suites</span>
        <MaskLines as="h2" className="suites-head__title" lines={["Suites"]} />
      </div>
      <div className="suite-grid wrap">
        {suites.map((s, i) => (
          <SuiteCard key={s.slug} suite={s} order={i} />
        ))}
      </div>
    </section>
  );
}

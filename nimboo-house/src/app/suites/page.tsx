import type { Metadata } from "next";
import { suites } from "@/lib/data";
import SuiteCard from "@/components/suite-card";
import { MaskLines, Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Suites with Soul",
  description: "Nine hand-restored suites in a 1906 haveli in Brahmpuri, Jaipur — from a courtyard room for two to a two-bedroom haveli apartment for six.",
};

export default function SuitesPage() {
  return (
    <main className="page-suits">
      <header className="page-head page-head--suites" data-nav="dark">
        <div className="wrap">
          <p className="eyebrow">Nimboo House · Jaipur</p>
          <MaskLines as="h1" className="page-head__title" lines={["Suites", "with Soul."]} />
          <Reveal className="page-head__row" delay={0.15}>
            <p>
              Nine rooms, no two alike. Some open onto the courtyard, some climb to the chhatri terrace, and one has its own cold plunge pool. All come with hand-block linen, filter coffee or masala chai, and breakfast wherever you fancy it.
            </p>
            <span className="chip chip--outline">{suites.length} <span className="chip__count chip__count--plain">Suites</span></span>
          </Reveal>
        </div>
      </header>

      <section className="suites-showcase suites-showcase--sub" data-nav="dark" aria-label="All suites">
        <div className="suite-grid wrap">
          {suites.map((s, i) => (
            <SuiteCard key={s.slug} suite={s} order={i} priority={i < 2} />
          ))}
        </div>
      </section>
    </main>
  );
}

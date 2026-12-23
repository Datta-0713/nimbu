import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";
import { MaskLines, Reveal } from "@/components/Reveal";
import ParallaxImage from "@/components/home/ParallaxImage";
import Locations from "@/components/home/Locations";

export const metadata: Metadata = {
  title: "About — a haveli restored by hand",
  description: "The story of Nimboo House: a 1906 family haveli in Brahmpuri, restored over four years by sixty local artisans and run by Meera and her family.",
};

export default function AboutPage() {
  return (
    <main className="page-about">
      <header className="page-head page-head--about" data-nav="dark">
        <div className="wrap page-head__split">
          <div>
            <p className="eyebrow">Nimboo House · Est. 1906</p>
            <MaskLines as="h1" className="page-head__title page-head__title--about" lines={["About"]} />
          </div>
          <Reveal className="page-head__side" delay={0.12}>
            <p>
              A family haveli in Brahmpuri, brought back to life one arch at a time. We are not a hotel group and have no plans to become one — just a home with nine very good spare rooms.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="about-phil" data-nav="dark">
        <div className="wrap">
          <Reveal className="about-phil__head">
            <span className="chip chip--outline">Our way of hosting</span>
            <h2>My Philosophy</h2>
          </Reveal>
          <div className="about-phil__rows">
            {[
              { k: "01", t: "Restore, don't replace.", p: "We spent four years learning the house before touching it. Original terrazzo floors were polished, not poured over. The jaalis were re-carved by hand in the same Dholpur sandstone. Where a beam had to go, we used salvaged teak from a friend's grandfather's shop in Churu." },
              { k: "02", t: "Comfort is not a compromise.", p: "Old walls, yes — but also strong showers, silent air conditioning, filtered water and mattresses we tested for a month. Heritage should never mean sore backs or cold buckets of water. Everything you can't see works as hard as everything you can." },
              { k: "03", t: "The neighbourhood sets the pace.", p: "Our team is from Brahmpuri and Amer. Our milk comes from the doodhwala on the corner, our vegetables from the morning mandi, our kulhads from the potter two lanes over. When you stay here, your money stays close to home." },
            ].map((row, i) => (
              <Reveal key={row.k} className={`about-phil__row${i === 1 ? " about-phil__row--indent" : ""}`} delay={i * 0.05}>
                <span className="about-phil__k">{row.k}</span>
                <h3>{row.t}</h3>
                <p>{row.p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="about-portraits" data-nav="dark">
        <div className="wrap about-portraits__grid">
          <Reveal className="about-portraits__tall" y={40}>
            <Image src="/images/host.jpg" alt="Meera at home in the Nimboo House courtyard" width={720} height={920} sizes="(max-width: 900px) 100vw, 46vw" />
            <span className="about-portraits__cap">Meera · Host</span>
          </Reveal>
          <div className="about-portraits__side">
            <Reveal y={40}>
              <h2>Some houses are built.<br /><em>Ours was listened to.</em></h2>
              <p>
                My grandfather, a stationmaster on the old Rajputana line, bought the house in 1952. He added the second stair and the marble swing in the courtyard. My father planted the neem tree that now shades every breakfast. I added underfloor wiring, very quiet air conditioners and a coffee machine I am slightly too proud of.
              </p>
              <p>
                What stayed the same: the sound of the temple bell at six, the smell of wet sandstone after the first monsoon shower, and the assumption that anyone who walks through the door is family until proven otherwise.
              </p>
              <Link href="/contact" className="text-link" data-cursor="hover">Come say hello <ArrowUpRight width={14} height={14} /></Link>
            </Reveal>
            <Reveal className="about-portraits__small" y={40} delay={0.1}>
              <Image src="/images/gallery-4.jpg" alt="A quiet window seat at Nimboo House" width={560} height={420} sizes="(max-width: 900px) 100vw, 34vw" />
            </Reveal>
          </div>
        </div>
      </section>

      <ParallaxImage src="/images/jaipur-6.jpg" alt="Hawa Mahal in the golden evening light" chips={["The Pink City", "16 min from our lane"]} />

      <Locations />
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "../Icons";
import { MaskLines, Reveal } from "../Reveal";

export default function AboutIntro() {
  return (
    <section className="about-intro" id="about" data-nav="dark">
      <div className="wrap">
        <MaskLines
          as="h1"
          className="about-intro__title"
          lines={[<>Namaste, I&apos;m <em>Meera.</em></>]}
        />
        <div className="about-intro__grid">
          <Reveal className="about-intro__copy">
            <p className="about-intro__lead">
              I grew up in this house, chasing pigeons off the terrace and doing my homework under the neem tree. After years away in Mumbai and Copenhagen, I came back to open its doors to travellers who want to feel Jaipur rather than tick it off.
            </p>
            <p>
              Nimboo House is still very much a family home. My parents live two lanes away, the neighbours still ask after you by name, and breakfast is whatever was fresh at the sabzi mandi that morning. We just happen to have very good beds and very hot showers now.
            </p>
            <Link href="/book" className="text-link" data-cursor="hover">Book Your Stay <ArrowUpRight width={14} height={14} /></Link>
          </Reveal>
          <Reveal className="about-intro__portrait" delay={0.1} y={44}>
            <Image src="/images/host.jpg" alt="Meera, the host of Nimboo House, in the courtyard" width={666} height={1011} sizes="(max-width: 900px) 100vw, 46vw" />
            <span className="about-intro__caption">Meera · Third-generation host</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

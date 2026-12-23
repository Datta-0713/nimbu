import Image from "next/image";
import Link from "next/link";
import { nearby } from "@/lib/data";
import { ArrowUpRight, Pin } from "../Icons";
import { MaskLines, Reveal } from "../Reveal";

export default function Locations() {
  return (
    <section className="locations" id="visit" data-nav="light">
      <div className="locations__grid wrap">
        <div className="locations__copy">
          <MaskLines as="h2" className="locations__title" lines={["Find us in", "Brahmpuri."]} />
          <Reveal className="locations__body">
            <p className="locations__lead">
              Tucked in the old Brahmpuri lane below Amber Fort — close enough to walk to the stepwell for sunrise, far enough from the bazaar noise to hear the koel at dusk.
            </p>
            <ul className="locations__nearby">
              {nearby.map((n) => (
                <li key={n.name}><span>{n.name}</span><span className="locations__dots" /><span>{n.time}</span></li>
              ))}
            </ul>
            <div className="locations__actions">
              <Link href="/book" className="btn btn--cream" data-cursor="hover">Book Now <ArrowUpRight width={13} height={13} /></Link>
              <a className="locations__addr" href="https://maps.google.com/?q=Brahmpuri+Jaipur" target="_blank" rel="noreferrer noopener">
                <Pin width={15} height={15} /> Open in Maps
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal className="locations__media" y={40} amount={0.1}>
          <Image src="/images/jaipur-6.jpg" alt="Hawa Mahal in the Pink City, Jaipur" width={720} height={820} sizes="(max-width: 900px) 100vw, 48vw" />
          <span className="chip chip--glass locations__badge"><Pin width={13} height={13} /> 14 Gali No. 3, Brahmpuri</span>
        </Reveal>
      </div>
    </section>
  );
}

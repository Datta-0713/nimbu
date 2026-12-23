import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatINR, getSuite, suites } from "@/lib/data";
import { ArrowUpRight, Check, Expand, Person, Pin } from "@/components/Icons";
import { MaskLines, Reveal } from "@/components/Reveal";
import SuiteCard from "@/components/suite-card";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return suites.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const suite = getSuite(slug);
  if (!suite) return { title: "Suite not found" };
  return {
    title: `${suite.name} — ${suite.category} Suite`,
    description: `${suite.short} ${suite.size} m², sleeps ${suite.guests}, from ${formatINR(suite.price)} a night.`,
  };
}

export default async function SuiteDetailPage({ params }: Props) {
  const { slug } = await params;
  const suite = getSuite(slug);
  if (!suite) notFound();

  const idx = suites.findIndex((s) => s.slug === suite.slug);
  const others = [suites[(idx + 1) % suites.length], suites[(idx + 2) % suites.length]];

  return (
    <main className="detail" data-nav="dark">
      <header className="detail__head">
        <div className="wrap detail__head-inner">
          <p className="eyebrow">{suite.category} Collection · Sleeps {suite.guests}</p>
          <MaskLines as="h1" className="detail__title" lines={[suite.name]} />
          <p className="detail__view">{suite.view} · {suite.size} m² · from {formatINR(suite.price)} / night</p>
          <div className="detail__actions">
            <Link href={`/book/suite?suite=${suite.slug}`} className="btn btn--cream" data-cursor="hover">Check Availability <ArrowUpRight width={13} height={13} /></Link>
          </div>
          <div className="detail__scroll">
            <span className="chip chip--outline">Scroll to Discover</span>
          </div>
        </div>
      </header>

      <section className="detail__gallery wrap" aria-label={`${suite.name} gallery`}>
        {suite.images.map((img, i) => (
          <Reveal key={`${img.src}-${i}`} className={`gal-row${i % 2 === 1 ? " gal-row--right" : ""}`} y={36} amount={0.12}>
            <figure>
              <div className="gal-row__media">
                <Image src={img.src} alt={`${suite.name} — ${img.label}`} width={980} height={654} sizes="(max-width: 900px) 100vw, 68vw" />
              </div>
              <figcaption>
                <span>{img.label}</span>
                <span>{String(i + 1).padStart(2, "0")} / {String(suite.images.length).padStart(2, "0")}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </section>

      <section className="detail__info" data-nav="dark">
        <div className="wrap detail__info-grid">
          <Reveal className="detail__desc">
            <p className="eyebrow">The suite</p>
            <h2>{suite.intro}</h2>
            {suite.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            <div className="detail__badges">
              <span className="mini-chip mini-chip--lg"><Expand width={14} height={14} /> {suite.size} m²</span>
              <span className="mini-chip mini-chip--lg"><Person width={14} height={14} /> Up to {suite.guests} guests</span>
              {suite.parking && <span className="mini-chip mini-chip--lg mini-chip--text">Free Parking</span>}
            </div>
          </Reveal>
          <Reveal className="detail__features" delay={0.1}>
            <p className="eyebrow">In your suite</p>
            <ul>
              {suite.features.map((f) => <li key={f}><Check width={15} height={15} /> <span>{f}</span></li>)}
            </ul>
            <div className="detail__rate">
              <div><span>From</span><strong>{formatINR(suite.price)}</strong><small>/ night · incl. breakfast & taxes</small></div>
              <Link href={`/book/suite?suite=${suite.slug}`} className="btn btn--henna" data-cursor="hover">Reserve {suite.name} <ArrowUpRight width={13} height={13} /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="detail__location" data-nav="dark">
        <div className="wrap detail__location-grid">
          <div className="detail__map" aria-label="Stylised map of Brahmpuri, Jaipur">
            <div className="detail__map-grid" />
            <span className="detail__map-pin"><Pin width={20} height={20} /> Nimboo House</span>
            <span className="detail__map-label detail__map-label--fort">Amber Fort ↗</span>
            <span className="detail__map-label detail__map-label--kund">Panna Meena ka Kund</span>
            <span className="detail__map-label detail__map-label--road">Amer Road</span>
            <svg viewBox="0 0 800 520" preserveAspectRatio="none" aria-hidden="true">
              <path d="M-20 420 C160 350 260 390 420 300 S650 250 820 120" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2 7" />
              <path d="M90 -20 C140 140 250 190 310 300 S380 440 400 560" fill="none" stroke="currentColor" strokeWidth="1" />
              <path d="M600 20 C560 140 640 230 590 360 S520 480 500 560" fill="none" stroke="currentColor" strokeWidth="1" />
              <path d="M420 300 C500 280 580 260 660 210" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="1 6" />
            </svg>
          </div>
          <Reveal className="detail__location-copy">
            <p className="eyebrow">Where you&apos;ll be</p>
            <h2>Brahmpuri, Jaipur</h2>
            <p>
              A quiet, lived-in lane below Amber Fort, five minutes on foot from the geometric stepwell of Panna Meena ka Kund. Our team will send a pin and an auto-driver briefing a day before you arrive.
            </p>
            <ul className="detail__location-facts">
              <li><span>Address</span><span>14 Gali No. 3, Brahmpuri, Amer Road, Jaipur 302002</span></li>
              <li><span>Airport</span><span>24 km · about 45 min</span></li>
              <li><span>Railway station</span><span>13 km · about 30 min</span></li>
              <li><span>Check-in / out</span><span>2:00 pm / 11:00 am</span></li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="detail__others" data-nav="dark">
        <div className="wrap">
          <div className="detail__others-head">
            <h2>More Jaipur Stays</h2>
            <Link href="/suites" className="text-link" data-cursor="hover">View all 9 suites <ArrowUpRight width={14} height={14} /></Link>
          </div>
          <div className="detail__others-grid">
            {others.map((s, i) => <SuiteCard key={s.slug} suite={s} order={i === 0 ? 3 : 0} />)}
          </div>
        </div>
      </section>

      <section className="detail__cta" data-nav="dark">
        <div className="wrap detail__cta-inner">
          <p className="eyebrow">Your room is ready when you are</p>
          <h2>Stay a little longer.<br /><em>Jaipur rewards it.</em></h2>
          <Link href={`/book/suite?suite=${suite.slug}`} className="btn btn--cream btn--lg" data-cursor="hover">Book {suite.name} <ArrowUpRight width={14} height={14} /></Link>
        </div>
      </section>
    </main>
  );
}

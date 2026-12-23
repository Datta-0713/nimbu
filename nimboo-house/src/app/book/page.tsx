"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { suites, formatINR } from "@/lib/data";
import { ArrowUpRight, Check, Expand, Person } from "@/components/Icons";
import { MaskLines, Reveal } from "@/components/Reveal";

type Applied = { arrival: string; departure: string; guests: number };

function nightsBetween(a: string, b: string) {
  if (!a || !b) return 0;
  const d1 = new Date(a + "T00:00:00").getTime();
  const d2 = new Date(b + "T00:00:00").getTime();
  return Math.max(0, Math.round((d2 - d1) / 86400000));
}

export default function BookPage() {
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState(2);
  const [applied, setApplied] = useState<Applied | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const a = q.get("arrival") || "";
    const d = q.get("departure") || "";
    const g = Number(q.get("guests") || 0);
    if (a) setArrival(a);
    if (d) setDeparture(d);
    if (g > 0) setGuests(g);
    if (a && d) setApplied({ arrival: a, departure: d, guests: g > 0 ? g : 2 });
  }, []);

  const nights = applied ? nightsBetween(applied.arrival, applied.departure) : 0;
  const visible = useMemo(() => {
    if (!applied) return suites;
    // Deterministic availability simulation: every third suite has a maintenance hold on the 11th–13th of a month.
    const arrDay = new Date(applied.arrival + "T00:00:00").getDate();
    return suites.filter((s, i) => s.guests >= applied.guests && !((arrDay >= 11 && arrDay <= 13) && i % 3 === 1));
  }, [applied]);

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (arrival && departure && nightsBetween(arrival, departure) <= 0) {
      setApplied(null);
      return;
    }
    setApplied({ arrival, departure, guests });
    window.setTimeout(() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  const query = (slug: string) => {
    const p = new URLSearchParams({ suite: slug });
    if (applied?.arrival) p.set("arrival", applied.arrival);
    if (applied?.departure) p.set("departure", applied.departure);
    if (applied?.guests) p.set("guests", String(applied.guests));
    return `/book/suite?${p.toString()}`;
  };

  return (
    <main className="page-book">
      <header className="page-head page-head--book" data-nav="dark">
        <div className="wrap">
          <p className="eyebrow">Direct booking · Best rate, always</p>
          <MaskLines as="h1" className="page-head__title" lines={["Book Your Stay"]} />
          <Reveal className="page-head__row" delay={0.12}>
            <p>
              Pick your dates and we&apos;ll show you what&apos;s free. Every direct booking includes breakfast in the courtyard or your room, filter coffee and chai all day, and our favourite Jaipur map with the tourist traps crossed out.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <form className="searchbar" onSubmit={onSearch} aria-label="Search suite availability">
              <label className="searchbar__field">
                <span>Arrival</span>
                <input type="date" value={arrival} onChange={(e) => setArrival(e.target.value)} aria-label="Arrival date" />
              </label>
              <label className="searchbar__field">
                <span>Departure</span>
                <input type="date" value={departure} min={arrival || undefined} onChange={(e) => setDeparture(e.target.value)} aria-label="Departure date" />
              </label>
              <label className="searchbar__field searchbar__field--guests">
                <span>Guests</span>
                <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} aria-label="Number of guests">
                  {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>)}
                </select>
              </label>
              <button type="submit" className="searchbar__submit" data-cursor="hover">Search <ArrowUpRight width={14} height={14} /></button>
            </form>
          </Reveal>
        </div>
      </header>

      <section className="book-results" id="results" data-nav="dark" aria-live="polite">
        <div className="wrap">
          <div className="book-results__bar">
            <h2>
              {applied && nights > 0
                ? `${visible.length} ${visible.length === 1 ? "suite" : "suites"} for ${nights} ${nights === 1 ? "night" : "nights"}`
                : applied && nights === 0
                  ? "Choose an arrival and a later departure date"
                  : "All nine suites"}
            </h2>
            <span className="book-results__hint">Rates include breakfast, Wi-Fi and GST. No prepayment needed.</span>
          </div>

          <div className="book-rows">
            {visible.map((s, i) => (
              <Reveal key={s.slug} y={26} amount={0.08}>
                <article className="book-row">
                  <Link href={query(s.slug)} className="book-row__media" data-cursor="view" aria-label={`View ${s.name}`}>
                    <Image src={s.images[0].src} alt={`${s.name} — ${s.view}`} width={416} height={278} sizes="(max-width: 900px) 100vw, 30vw" />
                  </Link>
                  <div className="book-row__info">
                    <p className="eyebrow">{s.category} Collection · {s.view}</p>
                    <h3><Link href={query(s.slug)}>{s.name}</Link></h3>
                    <p className="book-row__short">{s.intro}</p>
                    <div className="suite-card__chips">
                      <span className="mini-chip"><Expand width={13} height={13} /> {s.size} m²</span>
                      <span className="mini-chip"><Person width={13} height={13} /> {s.guests}</span>
                      {s.parking && <span className="mini-chip mini-chip--text">Free Parking</span>}
                    </div>
                    <ul className="book-row__perks">
                      <li><Check width={13} height={13} /> Breakfast included</li>
                      <li><Check width={13} height={13} /> Free cancellation up to 7 days before</li>
                      <li><Check width={13} height={13} /> Pay at the haveli</li>
                    </ul>
                  </div>
                  <div className="book-row__price">
                    <div>
                      <span>from</span>
                      <strong>{formatINR(s.price)}</strong>
                      <small>/ night</small>
                    </div>
                    {nights > 0 && <p>{formatINR(s.price * nights)} total for {nights} {nights === 1 ? "night" : "nights"}</p>}
                    <Link href={query(s.slug)} className="btn btn--cream" data-cursor="hover">
                      {applied && nights > 0 ? "Reserve" : "Check Dates"} <ArrowUpRight width={13} height={13} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
            {visible.length === 0 && (
              <div className="book-empty">
                <h3>No suite fits those dates and guests.</h3>
                <p>Try fewer guests or a different arrival date, or write to <a href="mailto:hello@nimboohouse.in">hello@nimboohouse.in</a> and we&apos;ll shuffle things around for you.</p>
                <button type="button" className="btn btn--cream" onClick={() => { setApplied(null); setArrival(""); setDeparture(""); setGuests(2); }}>Show all suites</button>
              </div>
            )}
          </div>
          <p className="book-notes">
            Availability and pricing above are indicative. Our team confirms every request by email within 24 hours. This site is a demonstration build — no payment is collected online.
          </p>
        </div>
      </section>
    </main>
  );
}

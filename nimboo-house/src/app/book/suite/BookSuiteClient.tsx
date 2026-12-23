"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { formatINR, getSuite, suites, type Suite } from "@/lib/data";
import { ArrowUpRight, Check, Expand, Person } from "@/components/Icons";
import { MaskLines, Reveal } from "@/components/Reveal";

const iso = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

function nightsBetween(a: string, b: string) {
  if (!a || !b) return 0;
  return Math.max(0, Math.round((new Date(b + "T00:00:00").getTime() - new Date(a + "T00:00:00").getTime()) / 86400000));
}

const prettyDate = (s: string) => {
  if (!s) return "—";
  const d = new Date(s + "T00:00:00");
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

export default function BookSuiteClient() {
  const sp = useSearchParams();
  const router = useRouter();
  const initialSlug = sp.get("suite") || "haveli-n1";
  const initialSuite: Suite = getSuite(initialSlug) || suites[0];

  const [slug, setSlug] = useState(initialSuite.slug);
  const suite = getSuite(slug) || suites[0];
  const [arrival, setArrival] = useState(sp.get("arrival") || "");
  const [departure, setDeparture] = useState(sp.get("departure") || "");
  const [guests, setGuests] = useState(Math.min(Math.max(Number(sp.get("guests") || 2), 1), initialSuite.guests));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!arrival || !departure) {
      const a = new Date();
      a.setDate(a.getDate() + 7);
      const d = new Date(a);
      d.setDate(d.getDate() + 2);
      setArrival((prev) => prev || iso(a));
      setDeparture((prev) => prev || iso(d));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (guests > suite.guests) setGuests(suite.guests);
  }, [suite, guests]);

  const nights = nightsBetween(arrival, departure);
  const total = suite.price * nights;
  const tax = Math.round(total * 0.12);
  const payable = total + tax;
  const validDates = nights > 0;

  const ref = useMemo(() => `NH-${Math.random().toString(36).slice(2, 5).toUpperCase()}${Date.now().toString(36).slice(-3).toUpperCase()}`, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validDates) { setError("Please choose a departure date after your arrival date."); return; }
    if (!name.trim() || !email.trim() || !phone.trim()) { setError("Please add your name, email and phone so we can confirm your stay."); return; }
    const p = new URLSearchParams({ ref, suite: suite.slug, arrival, departure, guests: String(guests), name: name.trim() });
    router.push(`/booking-confirmed?${p.toString()}`);
  };

  return (
    <main className="book-suite" data-nav="dark">
      <header className="page-head page-head--booksingle">
        <div className="wrap">
          <p className="eyebrow"><Link href="/book">Book Your Stay</Link> / Reserve</p>
          <MaskLines as="h1" className="page-head__title page-head__title--booksingle" lines={["Reserve Your Suite"]} />
          <Reveal delay={0.1}>
            <p className="book-suite__intro">No prepayment, no booking fee. Send us your details and we&apos;ll hold the room for 24 hours while we confirm by email or WhatsApp.</p>
          </Reveal>
        </div>
      </header>

      <section className="wrap book-suite__grid">
        <Reveal className="book-suite__formwrap" y={26}>
          <form className="booking-form" onSubmit={submit} noValidate>
            <fieldset>
              <legend><span>01</span> Your stay</legend>
              <div className="booking-form__row">
                <label>
                  <span>Suite</span>
                  <select value={slug} onChange={(e) => setSlug(e.target.value)}>
                    {suites.map((s) => <option key={s.slug} value={s.slug}>{s.name} — {s.size} m², up to {s.guests}</option>)}
                  </select>
                </label>
                <label>
                  <span>Guests</span>
                  <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
                    {Array.from({ length: suite.guests }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>)}
                  </select>
                </label>
              </div>
              <div className="booking-form__row">
                <label>
                  <span>Arrival</span>
                  <input type="date" value={arrival} onChange={(e) => { setArrival(e.target.value); setError(""); }} />
                </label>
                <label>
                  <span>Departure</span>
                  <input type="date" value={departure} min={arrival || undefined} onChange={(e) => { setDeparture(e.target.value); setError(""); }} />
                </label>
              </div>
              {!validDates && <p className="booking-form__warn">Departure must be at least one day after arrival.</p>}
            </fieldset>

            <fieldset>
              <legend><span>02</span> Your details</legend>
              <div className="booking-form__row">
                <label>
                  <span>Full name *</span>
                  <input type="text" value={name} onChange={(e) => { setName(e.target.value); setError(""); }} placeholder="Ananya Sharma" autoComplete="name" required />
                </label>
                <label>
                  <span>Email *</span>
                  <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} placeholder="you@example.com" autoComplete="email" required />
                </label>
              </div>
              <div className="booking-form__row">
                <label>
                  <span>Phone / WhatsApp *</span>
                  <input type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setError(""); }} placeholder="+91 98xxx xxxxx" autoComplete="tel" required />
                </label>
                <label>
                  <span>Anything we should know?</span>
                  <input type="text" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Late arrival, dietary needs, a surprise…" />
                </label>
              </div>
            </fieldset>

            {error && <p className="booking-form__error" role="alert">{error}</p>}

            <button type="submit" className="btn btn--cream btn--lg booking-form__submit" data-cursor="hover">
              Send Reservation Request <ArrowUpRight width={14} height={14} />
            </button>
            <p className="booking-form__fine">
              This is a demonstration booking flow — no payment is taken and no room is actually held. In a live stay, our team would reply within 24 hours to confirm availability and share payment options.
            </p>
          </form>
        </Reveal>

        <Reveal className="book-suite__summarywrap" delay={0.08} y={26}>
          <aside className="booking-summary" aria-label="Booking summary">
            <div className="booking-summary__media">
              <Image src={suite.images[0].src} alt={`${suite.name} — ${suite.view}`} width={600} height={400} sizes="(max-width: 900px) 100vw, 36vw" />
              <span className="chip chip--glass">{suite.category} Collection</span>
            </div>
            <div className="booking-summary__body">
              <h2>{suite.name}</h2>
              <p className="booking-summary__view">{suite.view} · {suite.size} m²</p>
              <div className="suite-card__chips">
                <span className="mini-chip"><Expand width={13} height={13} /> {suite.size} m²</span>
                <span className="mini-chip"><Person width={13} height={13} /> {guests} {guests === 1 ? "guest" : "guests"}</span>
              </div>
              <dl className="booking-summary__lines">
                <div><dt>Arrival</dt><dd>{prettyDate(arrival)} · from 2:00 pm</dd></div>
                <div><dt>Departure</dt><dd>{prettyDate(departure)} · by 11:00 am</dd></div>
                <div><dt>Nights</dt><dd>{nights || "—"}</dd></div>
                <div><dt>{formatINR(suite.price)} × {nights || 0} {nights === 1 ? "night" : "nights"}</dt><dd>{formatINR(total)}</dd></div>
                <div><dt>GST (12%)</dt><dd>{formatINR(tax)}</dd></div>
                <div className="booking-summary__total"><dt>Total, incl. breakfast</dt><dd>{formatINR(payable)}</dd></div>
              </dl>
              <ul className="booking-summary__perks">
                <li><Check width={14} height={14} /> Breakfast in the courtyard or your room</li>
                <li><Check width={14} height={14} /> Chai, filter coffee & filtered water all day</li>
                <li><Check width={14} height={14} /> Free cancellation up to 7 days before arrival</li>
                <li><Check width={14} height={14} /> Pay at the haveli — cash, UPI or card</li>
              </ul>
            </div>
          </aside>
        </Reveal>
      </section>
    </main>
  );
}

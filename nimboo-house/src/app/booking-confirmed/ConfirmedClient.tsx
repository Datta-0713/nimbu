"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { formatINR, getSuite, suites } from "@/lib/data";
import { ArrowUpRight, Check } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

const prettyDate = (s: string) => {
  if (!s) return "—";
  return new Date(s + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
};

export default function ConfirmedClient() {
  const sp = useSearchParams();
  const ref = sp.get("ref") || "NH-PENDING";
  const suite = getSuite(sp.get("suite") || "") || suites[0];
  const arrival = sp.get("arrival") || "";
  const departure = sp.get("departure") || "";
  const guests = Number(sp.get("guests") || 2);
  const name = sp.get("name") || "Guest";
  const nights = arrival && departure ? Math.max(0, Math.round((new Date(departure + "T00:00:00").getTime() - new Date(arrival + "T00:00:00").getTime()) / 86400000)) : 0;
  const total = Math.round(suite.price * nights * 1.12);

  return (
    <main className="confirmed" data-nav="dark">
      <div className="wrap confirmed__inner">
        <Reveal>
          <span className="confirmed__tick"><Check width={30} height={30} /></span>
          <p className="eyebrow">Reference {ref}</p>
          <h1>Your stay is <em>pencilled in</em>, {name.split(" ")[0]}.</h1>
          <p className="confirmed__lead">
            We&apos;ve noted your request for {suite.name}. In a live booking, a confirmation email with payment options and a pin to our lane in Brahmpuri would reach your inbox within 24 hours.
          </p>
        </Reveal>

        <Reveal className="confirmed__card" delay={0.1}>
          <div className="confirmed__row"><span>Suite</span><strong>{suite.name} · {suite.category} Collection</strong></div>
          <div className="confirmed__row"><span>Arrival</span><strong>{prettyDate(arrival)} · from 2:00 pm</strong></div>
          <div className="confirmed__row"><span>Departure</span><strong>{prettyDate(departure)} · by 11:00 am</strong></div>
          <div className="confirmed__row"><span>Guests</span><strong>{guests} {guests === 1 ? "guest" : "guests"}</strong></div>
          <div className="confirmed__row"><span>Nights</span><strong>{nights || "—"}</strong></div>
          <div className="confirmed__row confirmed__row--total"><span>Estimated total</span><strong>{nights > 0 ? formatINR(total) : "—"} <small>incl. breakfast & GST</small></strong></div>
          <p className="confirmed__fine">
            Demonstration confirmation — no payment has been taken and no room is actually reserved. This reference lives only in your browser session.
          </p>
        </Reveal>

        <Reveal className="confirmed__actions" delay={0.16}>
          <Link href="/suites" className="btn btn--cream" data-cursor="hover">Explore all suites <ArrowUpRight width={13} height={13} /></Link>
          <Link href="/" className="text-link" data-cursor="hover">Back to Nimboo House</Link>
        </Reveal>
      </div>
    </main>
  );
}

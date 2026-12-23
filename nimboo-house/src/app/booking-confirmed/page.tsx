import type { Metadata } from "next";
import { Suspense } from "react";
import ConfirmedClient from "./ConfirmedClient";

export const metadata: Metadata = {
  title: "Reservation Request Received",
  description: "Your reservation request has been noted by Nimboo House, Jaipur.",
};

export default function BookingConfirmedPage() {
  return (
    <Suspense fallback={<main className="confirmed"><div className="wrap"><p className="eyebrow">Loading confirmation…</p></div></main>}>
      <ConfirmedClient />
    </Suspense>
  );
}

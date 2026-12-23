import type { Metadata } from "next";
import { Suspense } from "react";
import BookSuiteClient from "./BookSuiteClient";

export const metadata: Metadata = {
  title: "Reserve a Suite",
  description: "Choose your suite, dates and guests, and send a direct reservation request to Nimboo House, Jaipur.",
};

export default function BookSuitePage() {
  return (
    <Suspense fallback={<main className="book-suite"><div className="wrap"><p className="eyebrow">Loading your suite…</p></div></main>}>
      <BookSuiteClient />
    </Suspense>
  );
}

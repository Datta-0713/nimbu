import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This lane does not lead anywhere in Nimboo House. Head back to the haveli or explore our suites.",
};

export default function NotFound() {
  return (
    <main className="notfound" data-nav="dark">
      <div className="wrap notfound__inner">
        <span className="notfound__code" aria-hidden="true">404</span>
        <h1>This gali is a dead end.</h1>
        <p>
          The page you were looking for has been whitewashed, or perhaps never existed. The chai is still warm back at the
          haveli.
        </p>
        <div className="notfound__actions">
          <Link href="/" className="btn btn--cream btn--lg" data-cursor="hover">Back to Nimboo House <ArrowUpRight width={14} height={14} /></Link>
          <Link href="/suites" className="text-link" data-cursor="hover">Explore the nine suites</Link>
        </div>
      </div>
    </main>
  );
}

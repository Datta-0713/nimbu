import Image from "next/image";
import Link from "next/link";
import type { Suite } from "@/lib/data";
import { Expand, Person } from "./Icons";

const SHAPES = ["sq", "h", "h", "sq", "sq", "h", "h", "sq", "sq"] as const;

export function suiteShape(order: number) {
  return SHAPES[((order % SHAPES.length) + SHAPES.length) % SHAPES.length];
}

export default function SuiteCard({
  suite,
  order,
  priority = false,
  href,
}: {
  suite: Suite;
  order: number;
  priority?: boolean;
  href?: string;
}) {
  const shape = suiteShape(order);
  return (
    <article className={`suite-card suite-card--${shape}`} data-cursor="view">
      <Link href={href ?? `/suites/${suite.slug}`} className="suite-card__link">
        <div className="suite-card__media">
          <Image
            src={suite.images[0].src}
            alt={`${suite.name} — ${suite.view}`}
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            priority={priority}
          />
        </div>
        <div className="suite-card__meta">
          <h3>{suite.name}</h3>
          <div className="suite-card__chips">
            <span className="mini-chip" title="Size"><Expand width={13} height={13} /> {suite.size} m²</span>
            <span className="mini-chip" title="Sleeps"><Person width={13} height={13} /> {suite.guests}</span>
            {suite.parking && <span className="mini-chip mini-chip--text">Free Parking</span>}
          </div>
        </div>
      </Link>
    </article>
  );
}

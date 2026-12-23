import Image from "next/image";
import { reviews } from "@/lib/data";
import { Star } from "../Icons";
import { Reveal } from "../Reveal";

function ReviewCard({ review }: { review: (typeof reviews)[number] }) {
  return (
    <article className="review-card">
      <div className="review-card__top">
        <div className="review-card__stars" role="img" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => <Star key={i} width={14} height={14} />)}
        </div>
        <span className="review-card__score">5.00 / 5</span>
      </div>
      <p className="review-card__quote">“{review.quote}”</p>
      <footer className="review-card__foot">
        <Image src={review.avatar} alt="" width={40} height={40} className="review-card__avatar" />
        <span><strong>{review.name}</strong><small>{review.from}</small></span>
      </footer>
    </article>
  );
}

export default function Reviews() {
  const loop = [...reviews, ...reviews];
  return (
    <section className="reviews" id="reviews" data-nav="light">
      <div className="reviews__marquee" aria-hidden="true">
        <div className="reviews__marquee-track">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i}>Guest Notes <i>✦</i></span>
          ))}
        </div>
      </div>
      <div className="wrap reviews__head">
        <h2 className="sr-only">Guest notes</h2>
        <span className="chip chip--outline">6 <span className="chip__count chip__count--plain">Reviews</span></span>
      </div>

      <div className="reviews__rail">
        <div className="reviews__track">
          {[0, 1].map((dup) => (
            <div className="reviews__group" key={dup} aria-hidden={dup === 1}>
              {loop.map((r, i) => (
                <ReviewCard key={`${dup}-${i}`} review={r} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <Reveal className="wrap">
        <div className="reviews__stats">
          <div><strong>1,180+</strong><span>Verified guest notes</span></div>
          <div><strong>9.6 / 10</strong><span>Average stay rating</span></div>
          <div><strong>4.9 <Star width={18} height={18} /></strong><span>Google Reviews</span></div>
        </div>
      </Reveal>
    </section>
  );
}

import Image from "next/image";
import { philosophy } from "@/lib/data";
import { PhilosophyIcon } from "../Icons";
import { MaskLines, Reveal } from "../Reveal";

export default function Philosophy() {
  return (
    <section className="philosophy" id="philosophy" data-nav="light">
      <div className="wrap">
        <div className="philosophy__head">
          <MaskLines as="h2" className="philosophy__title" lines={["My Philosophy"]} />
          <span className="chip chip--outline philosophy__chip">3 <span className="chip__count chip__count--plain">Pillars</span></span>
        </div>
        <div className="philosophy__grid">
          {philosophy.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.08} y={40} amount={0.15}>
              <article className={`phil-card phil-card--${i + 1}`}>
                <div className="phil-card__top">
                  <PhilosophyIcon name={card.icon} />
                  <span className="phil-card__index">{card.index}</span>
                </div>
                <div className="phil-card__body">
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </div>
                <div className="phil-card__watermark" aria-hidden="true">
                  <Image src={i === 0 ? "/images/gallery-5.jpg" : i === 1 ? "/images/haveli-2.jpg" : "/images/chhatri-2.jpg"} alt="" width={150} height={110} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

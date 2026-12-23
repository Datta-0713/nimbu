import { MaskLines } from "../Reveal";

export default function BigText() {
  return (
    <section className="bigtext" id="story" data-nav="dark">
      <div className="wrap">
        <p className="eyebrow">Nimboo House · Brahmpuri, Jaipur · Since 1906</p>
        <MaskLines
          as="h2"
          className="bigtext__title"
          lines={[
            "An old haveli, a little",
            "lime plaster and a lot of",
            "unhurried afternoon light.",
          ]}
        />
        <div className="bigtext__foot">
          <span>Nine suites. One courtyard. Endless chai.</span>
        </div>
      </div>
    </section>
  );
}

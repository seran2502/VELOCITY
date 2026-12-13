import { MEDIA } from '../assets/media.js';

const systems = [
  'Electric powertrain.',
  'Advanced battery architecture.',
  'Lightweight carbon construction.',
  'Intelligent thermal management.',
];

export default function Engineering() {
  return (
    <section className="engineering section" id="engineering" aria-labelledby="engineering-title">
      <div className="section__inner engineering__grid">
        <figure className="engineering__visual">
          <div
            className="engineering__stage"
            role="img"
            aria-label="Scroll from the assembled VELOCITY concept car to an illustrative exploded architecture view of its body, chassis, battery, and drive units."
          >
            <img className="engineering__image engineering__image--assembled" src={MEDIA.reveal} alt="" loading="lazy" />
            <img className="engineering__image engineering__image--exploded" src={MEDIA.engineering} alt="" loading="lazy" />
          </div>
          <figcaption className="engineering__caption">
            <span className="engineering__caption-note">Illustrative concept architecture</span>
            <span className="engineering__sequence" aria-hidden="true">
              <span>Assembled</span>
              <span className="engineering__progress"><span data-engineering-progress /></span>
              <span>Exploded</span>
            </span>
          </figcaption>
        </figure>
        <div className="engineering__copy">
          <p className="eyebrow"><span className="section-number">04</span> Engineering</p>
          <h2 className="display engineering__heading" id="engineering-title"><span>Power is nothing</span><span>without precision.</span></h2>
          <p className="body-copy">Every component has a purpose. Every detail has been engineered to deliver an uncompromising driving experience.</p>
          <ul className="engineering__list">
            {systems.map((system) => <li key={system}>{system}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

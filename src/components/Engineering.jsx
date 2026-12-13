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
          <img className="story-image" src={MEDIA.engineering} alt="Exploded engineering visualization of a concept electric hypercar chassis, battery, drive units, and body panels" loading="lazy" />
          <figcaption className="engineering__caption">Concept architecture / illustrative visualization</figcaption>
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

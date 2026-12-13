import { MEDIA } from '../assets/media.js';

const features = [
  'Intelligent cockpit.',
  'Adaptive driving systems.',
  'Connected vehicle ecosystem.',
  'Next-generation user interface.',
];

export default function Technology() {
  return (
    <section className="technology section" id="technology" aria-labelledby="technology-title">
      <div className="section__inner technology__grid">
        <figure className="technology__visual">
          <img className="story-image" src={MEDIA.technology} alt="Minimalist VELOCITY concept cockpit with subtle red ambient lighting" loading="lazy" />
          <figcaption className="technology__caption">Designed around the driver</figcaption>
        </figure>
        <div className="technology__copy">
          <p className="eyebrow"><span className="section-number">06</span> Technology</p>
          <h2 className="display technology__heading" id="technology-title"><span>Intelligence in</span><span>every movement.</span></h2>
          <p className="body-copy">Technology should never distract from the experience. It should make every moment better.</p>
          <ul className="technology__list">
            {features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

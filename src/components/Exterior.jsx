import { MEDIA } from '../assets/media.js';

const features = [
  'Aerodynamic precision.',
  'Sculpted carbon body.',
  'Signature lighting.',
  'Performance-driven proportions.',
];
const details = [
  { label: 'Signature lighting', position: 'detail-tile--tl', alt: 'Narrow red LED headlight in a sculpted black fender' },
  { label: 'Sculpted body', position: 'detail-tile--tr', alt: 'Side body surface and aerodynamic intake' },
  { label: 'Forged wheel', position: 'detail-tile--bl', alt: 'Black multi-spoke performance wheel' },
  { label: 'Carbon diffuser', position: 'detail-tile--br', alt: 'Carbon-fiber rear diffuser and red tail-light edge' },
];

export default function Exterior() {
  return (
    <section className="exterior section" id="design" aria-labelledby="design-title">
      <div className="section__inner">
        <div className="exterior__header">
          <div>
            <p className="eyebrow"><span className="section-number">03</span> Exterior design</p>
            <h2 className="display exterior__heading" id="design-title"><span>Sculpted by air.</span><span>Defined by speed.</span></h2>
          </div>
          <ul className="exterior__features" aria-label="Exterior design features">
            {features.map((feature, index) => (
              <li className="exterior-feature" key={feature}>
                <span className="exterior-feature__index">0{index + 1}</span>
                <p className="exterior-feature__text">{feature}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="exterior__gallery" aria-label="VELOCITY exterior detail gallery">
          {details.map((detail) => (
            <figure className={`exterior-tile ${detail.position}`} key={detail.label}>
              <img className="exterior-tile__image" src={MEDIA.exteriorBoard} alt={detail.alt} loading="lazy" />
              <figcaption className="exterior-tile__label">{detail.label}</figcaption>
            </figure>
          ))}
        </div>
        <div className="exterior__detail">
          <img src={MEDIA.exteriorDetail} alt="Close view of the VELOCITY concept hypercar’s continuous red LED headlight and carbon-fiber front quarter" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

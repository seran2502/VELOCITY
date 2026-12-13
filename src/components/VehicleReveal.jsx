import { MEDIA } from '../assets/media.js';

export default function VehicleReveal() {
  return (
    <section className="vehicle-reveal section" id="vehicle-reveal" aria-labelledby="reveal-title">
      <img className="vehicle-reveal__image story-image" src={MEDIA.reveal} alt="Full three-quarter view of the VELOCITY concept hypercar in a dark studio" loading="lazy" />
      <div className="vehicle-reveal__scrim" aria-hidden="true" />
      <div className="vehicle-reveal__content section__inner">
        <p className="eyebrow"><span className="section-number">08</span> Full vehicle reveal</p>
        <h2 className="display vehicle-reveal__heading" id="reveal-title"><span>More than</span><span>a machine.</span><span>A statement.</span></h2>
        <p className="body-copy vehicle-reveal__copy">The next chapter of performance has arrived. Are you ready to experience it?</p>
        <a className="button button--primary" href="#contact">Discover the VELOCITY <span className="button__arrow" aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}

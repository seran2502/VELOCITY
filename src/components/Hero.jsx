import { MEDIA } from '../assets/media.js';

export default function Hero() {
  return (
    <section className="hero section" id="hero" aria-labelledby="hero-title">
      <img className="hero__image story-image" src={MEDIA.hero} alt="Front view of the matte-black VELOCITY concept hypercar in a dark studio" fetchPriority="high" />
      <div className="hero__scrim" aria-hidden="true" />
      <div className="hero__content">
        <div className="hero__copy">
          <p className="hero__tagline">Electric performance, reimagined</p>
          <h1 className="hero__title" id="hero-title"><span>The future</span><span>doesn’t wait.</span></h1>
          <p className="hero__subtitle">A new era of electric performance begins here.</p>
          <div className="action-row">
            <a className="button button--primary" href="#design">Explore the machine <span className="button__arrow" aria-hidden="true">↗</span></a>
            <a className="button button--secondary" href="#brand">Discover VELOCITY <span className="button__arrow" aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="hero__bottom">
          <a className="scroll-cue" href="#brand"><span className="scroll-cue__line" aria-hidden="true" />Scroll to experience</a>
          <span className="hero__index">01 / 08</span>
        </div>
      </div>
    </section>
  );
}

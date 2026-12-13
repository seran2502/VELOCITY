import { MEDIA } from '../assets/media.js';

export default function BrandIntro() {
  return (
    <section className="brand-intro section" id="brand" aria-labelledby="brand-title">
      <div className="section__inner brand-intro__grid">
        <div className="brand-intro__copy">
          <p className="eyebrow"><span className="section-number">02</span> Brand introduction</p>
          <h2 className="display brand-intro__heading" id="brand-title"><span>Not built</span><span>to follow.</span><span>Built to lead.</span></h2>
          <p className="brand-intro__quote">“The road has always belonged to those who dare to go further. Now, we’re redefining what it means to move forward.”</p>
          <p className="body-copy">Meet the machine engineered to challenge everything.</p>
          <a className="text-link" href="#design">Move through the design <span aria-hidden="true">↘</span></a>
        </div>
        <div className="brand-intro__image-wrap">
          <img className="brand-intro__image story-image" src={MEDIA.sideProfile} alt="Side profile of the VELOCITY concept hypercar, its black body defined by red studio light" loading="lazy" />
          <span className="image-caption">VELOCITY / FORM STUDY 001</span>
        </div>
      </div>
    </section>
  );
}

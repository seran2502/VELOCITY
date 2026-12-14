import { MEDIA } from '../assets/media.js';

const frames = [
  { key: 'brand', src: MEDIA.sideProfile, alt: 'Side profile of the VELOCITY concept hypercar, its black body defined by studio light', label: 'Form study' },
  { key: 'design', src: MEDIA.exteriorDetail, alt: 'VELOCITY concept hypercar exterior detail showing sculpted bodywork and signature lighting', label: 'Exterior study' },
  { key: 'engineering', src: MEDIA.reveal, alt: 'Assembled VELOCITY concept hypercar before the engineering architecture is revealed', label: 'Assembly state' },
  { key: 'engineering-exploded', src: MEDIA.engineering, alt: 'Illustrative exploded concept architecture of the VELOCITY body, chassis, battery, and drive units', label: 'Exploded architecture' },
  { key: 'performance', src: MEDIA.track, alt: 'VELOCITY concept hypercar on a night circuit', label: 'Performance study' },
  { key: 'technology', src: MEDIA.technology, alt: 'VELOCITY concept cockpit with an integrated display and subtle ambient lighting', label: 'Driver technology' },
  { key: 'interior', src: MEDIA.interior, alt: 'VELOCITY concept cabin with dark upholstery and carbon-fiber details', label: 'Cabin study' },
  { key: 'vehicle-reveal', src: MEDIA.reveal, alt: 'Full three-quarter view of the VELOCITY concept hypercar in a dark studio', label: 'Complete form' },
];

const engineeringSystems = [
  'Electric powertrain.',
  'Advanced battery architecture.',
  'Lightweight carbon construction.',
  'Intelligent thermal management.',
];

const technologyFeatures = [
  'Intelligent cockpit.',
  'Adaptive driving systems.',
  'Connected vehicle ecosystem.',
  'Next-generation user interface.',
];

const performanceBeats = [
  { value: '1.9', unit: 's', label: '0–100 km/h', story: 'From standstill. Into the next moment.' },
  { value: '350+', unit: 'km/h', label: 'Top speed', story: 'A horizon that keeps moving.' },
  { value: '1,200', unit: 'hp', label: 'Max power', story: 'Instant electric force, precisely delivered.' },
  { value: '800', unit: 'V', label: 'Architecture', story: 'A high-voltage foundation for sustained performance.' },
];

export default function VehicleStory() {
  return (
    <div className="vehicle-story" role="region" aria-label="VELOCITY vehicle story">
      <div className="vehicle-story__layout">
        <figure className="vehicle-story__stage">
          <div
            className="vehicle-story__media"
            data-vehicle-stage
            data-active="brand"
            role="img"
            aria-label={frames[0].alt}
          >
            {frames.map((frame, index) => (
              <img
                className={`vehicle-story__image${index === 0 ? ' is-active' : ''}`}
                data-story-image={frame.key}
                data-story-alt={frame.alt}
                data-story-label={frame.label}
                src={frame.src}
                alt=""
                aria-hidden="true"
                loading={index === 0 ? 'eager' : 'lazy'}
                key={frame.key}
              />
            ))}
            <span className="vehicle-story__light" aria-hidden="true" />
            <span className="vehicle-story__frame-index" aria-hidden="true">V / 01</span>
          </div>
          <figcaption className="vehicle-story__caption">
            <span className="vehicle-story__caption-copy">
              <span className="vehicle-story__caption-brand">VELOCITY / <span data-stage-label>Form study</span></span>
              <span className="vehicle-story__caption-note">Concept vehicle / visual study</span>
            </span>
            <span className="vehicle-story__sequence" aria-hidden="true">
              <span data-stage-current>01</span><span className="vehicle-story__sequence-divider">/</span><span>07</span>
            </span>
            <span className="vehicle-story__progress" aria-hidden="true"><span data-stage-progress /></span>
          </figcaption>
        </figure>

        <div className="vehicle-story__chapters">
          <section
            className="vehicle-story__chapter vehicle-story__chapter--brand"
            id="brand"
            aria-labelledby="brand-title"
            data-story-chapter
            data-stage-key="brand"
            data-story-label="Form study"
            data-story-alt={frames[0].alt}
          >
            <div className="vehicle-story__chapter-inner">
              <p className="eyebrow"><span className="section-number">02</span> The idea</p>
              <h2 className="display vehicle-story__heading" id="brand-title"><span>Not built</span><span>to follow.</span><span className="accent">Built to lead.</span></h2>
              <p className="vehicle-story__quote">“The road has always belonged to those who dare to go further. Now, we’re redefining what it means to move forward.”</p>
              <p className="body-copy">Meet the machine engineered to challenge everything.</p>
            </div>
          </section>

          <section
            className="vehicle-story__chapter"
            id="design"
            aria-labelledby="design-title"
            data-story-chapter
            data-stage-key="design"
            data-story-label={frames[1].label}
            data-story-alt={frames[1].alt}
          >
            <div className="vehicle-story__chapter-inner">
              <p className="eyebrow"><span className="section-number">03</span> Exterior design</p>
              <h2 className="display vehicle-story__heading" id="design-title"><span>Sculpted by air.</span><span className="accent">Defined by speed.</span></h2>
              <p className="body-copy">Four details. One unmistakable silhouette. Follow the form as it emerges from light and shadow.</p>
              <ul className="vehicle-story__feature-list" aria-label="Exterior design details">
                <li><span>01</span> A low, continuous silhouette</li>
                <li><span>02</span> Sculpted carbon bodywork</li>
                <li><span>03</span> A precise signature of light</li>
                <li><span>04</span> Performance-driven stance</li>
              </ul>
            </div>
          </section>

          <section
            className="vehicle-story__chapter"
            id="engineering"
            aria-labelledby="engineering-title"
            data-story-chapter
            data-stage-key="engineering"
            data-story-label={frames[2].label}
            data-story-alt={frames[2].alt}
          >
            <div className="vehicle-story__chapter-inner">
              <p className="eyebrow"><span className="section-number">04</span> Engineering</p>
              <h2 className="display vehicle-story__heading" id="engineering-title"><span>Power is nothing</span><span className="accent">without precision.</span></h2>
              <p className="body-copy">Every component has a purpose. Every detail has been engineered to deliver an uncompromising driving experience.</p>
              <ul className="vehicle-story__feature-list" aria-label="Illustrative concept engineering systems">
                {engineeringSystems.map((system, index) => <li key={system}><span>0{index + 1}</span>{system}</li>)}
              </ul>
              <p className="vehicle-story__note">Illustrative concept architecture</p>
            </div>
          </section>

          <section
            className="vehicle-story__chapter vehicle-story__chapter--performance"
            id="performance"
            aria-labelledby="performance-title"
            data-story-chapter
            data-stage-key="performance"
            data-story-label={frames[4].label}
            data-story-alt={frames[4].alt}
          >
            <div className="vehicle-story__chapter-inner">
              <p className="eyebrow"><span className="section-number">05</span> Performance</p>
              <h2 className="display vehicle-story__heading" id="performance-title"><span>Instant response.</span><span className="accent">Limitless feeling.</span></h2>
              <p className="body-copy">Pure electric power. Instant torque. An entirely new relationship between driver and machine.</p>
              <ol className="performance-beats" aria-label="Concept performance specifications">
                {performanceBeats.map((beat, index) => (
                  <li className="performance-beat" data-performance-beat key={beat.label}>
                    <span className="performance-beat__index">0{index + 1} / 04</span>
                    <strong className="performance-beat__value">{beat.value}<small>{beat.unit}</small></strong>
                    <div className="performance-beat__copy">
                      <span className="performance-beat__label">{beat.label}</span>
                      <p>{beat.story}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="vehicle-story__note">Concept specifications — illustrative only, not verified production performance.</p>
            </div>
          </section>

          <section
            className="vehicle-story__chapter"
            id="technology"
            aria-labelledby="technology-title"
            data-story-chapter
            data-stage-key="technology"
            data-story-label={frames[5].label}
            data-story-alt={frames[5].alt}
          >
            <div className="vehicle-story__chapter-inner">
              <p className="eyebrow"><span className="section-number">06</span> Technology</p>
              <h2 className="display vehicle-story__heading" id="technology-title"><span>Intelligence in</span><span className="accent">every movement.</span></h2>
              <p className="body-copy">Technology should never distract from the experience. It should make every moment better.</p>
              <ul className="vehicle-story__feature-list" aria-label="Concept driver technology">
                {technologyFeatures.map((feature, index) => <li key={feature}><span>0{index + 1}</span>{feature}</li>)}
              </ul>
            </div>
          </section>

          <section
            className="vehicle-story__chapter"
            id="interior"
            aria-labelledby="interior-title"
            data-story-chapter
            data-stage-key="interior"
            data-story-label={frames[6].label}
            data-story-alt={frames[6].alt}
          >
            <div className="vehicle-story__chapter-inner">
              <p className="eyebrow"><span className="section-number">07</span> Interior experience</p>
              <h2 className="display vehicle-story__heading" id="interior-title"><span>A new perspective</span><span className="accent">behind the wheel.</span></h2>
              <p className="body-copy">Precision meets comfort. Every surface, every interface, every interaction is designed around the driver.</p>
              <div className="vehicle-story__view-controls" role="group" aria-label="Choose an interior view">
                <button type="button" data-stage-choice="interior" aria-pressed="true">The cabin <span aria-hidden="true">↗</span></button>
                <button type="button" data-stage-choice="technology" aria-pressed="false">The cockpit <span aria-hidden="true">↗</span></button>
              </div>
              <p className="vehicle-story__note">Driver-first by design / VELOCITY concept</p>
            </div>
          </section>

          <section
            className="vehicle-story__chapter vehicle-story__chapter--reveal"
            id="vehicle-reveal"
            aria-labelledby="reveal-title"
            data-story-chapter
            data-stage-key="vehicle-reveal"
            data-story-label={frames[7].label}
            data-story-alt={frames[7].alt}
          >
            <div className="vehicle-story__chapter-inner">
              <p className="eyebrow"><span className="section-number">08</span> Full vehicle reveal</p>
              <h2 className="display vehicle-story__heading" id="reveal-title"><span>More than</span><span>a machine.</span><span className="accent">A statement.</span></h2>
              <p className="body-copy">The next chapter of performance has arrived. Are you ready to experience it?</p>
              <a className="button button--primary" href="#contact">Discover the VELOCITY <span className="button__arrow" aria-hidden="true">↗</span></a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

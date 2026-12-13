import { useState } from 'react';
import { MEDIA } from '../assets/media.js';

const views = [
  { id: 'cabin', label: 'The cabin', src: MEDIA.interior, alt: 'VELOCITY concept interior with dark leather seating and carbon-fiber details' },
  { id: 'cockpit', label: 'The cockpit', src: MEDIA.technology, alt: 'VELOCITY concept cockpit with an integrated display and red ambient light' },
];

export default function Interior() {
  const [active, setActive] = useState(views[0]);

  return (
    <section className="interior section" id="interior" aria-labelledby="interior-title">
      <div className="section__inner">
        <div className="interior__header">
          <div>
            <p className="eyebrow"><span className="section-number">07</span> Interior experience</p>
            <h2 className="display interior__heading" id="interior-title"><span>A new perspective</span><span>behind the wheel.</span></h2>
          </div>
          <p className="body-copy interior__intro">Precision meets comfort. Every surface, every interface, every interaction is designed around the driver.</p>
        </div>
        <figure className="interior__image">
          <img className="story-image" src={active.src} alt={active.alt} loading="lazy" />
          <figcaption className="interior__image-label">{active.label} / VELOCITY concept</figcaption>
        </figure>
        <div className="interior__caption">
          <span>Driver-first by design</span>
          <div className="interior__controls" role="group" aria-label="Interior image views">
            {views.map((view) => (
              <button key={view.id} type="button" aria-pressed={active.id === view.id} onClick={() => setActive(view)}>
                {view.label} <span aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

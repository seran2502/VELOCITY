import { MEDIA } from '../assets/media.js';

const details = [
  {
    label: 'Aerodynamic precision.',
    chapter: 'Air in motion.',
    copy: 'A low, continuous profile carries the eye from the sculpted nose to the rear haunches.',
    imageLabel: '01 / The silhouette',
    crop: 'tl',
    alt: 'Close-up of the VELOCITY concept car’s red headlight and front bodywork',
  },
  {
    label: 'Sculpted carbon body.',
    chapter: 'Light finds form.',
    copy: 'Dark surfaces emerge through contrast, turning each contour into part of the silhouette.',
    imageLabel: '02 / The body',
    crop: 'tr',
    alt: 'Sculpted side body surface and aerodynamic intake on the VELOCITY concept car',
  },
  {
    label: 'Signature lighting.',
    chapter: 'A line of red.',
    copy: 'A precise red signature cuts through the darkness, echoed from front to rear.',
    imageLabel: '03 / The signature',
    crop: 'bl',
    alt: 'Black multi-spoke performance wheel framed by the VELOCITY concept car’s red accent light',
  },
  {
    label: 'Performance-driven proportions.',
    chapter: 'Stance, distilled.',
    copy: 'A low roof, wide shoulders, and a long, tapering form give the concept its planted presence.',
    imageLabel: '04 / The stance',
    crop: 'br',
    alt: 'Rear diffuser and red tail-light detail on the VELOCITY concept car',
  },
];

export default function Exterior() {
  return (
    <section className="exterior section" id="design" aria-labelledby="design-title">
      <div className="section__inner">
        <header className="exterior__header">
          <div>
            <p className="eyebrow"><span className="section-number">03</span> Exterior design</p>
            <h2 className="display exterior__heading" id="design-title"><span>Sculpted by air.</span><span>Defined by speed.</span></h2>
          </div>
          <p className="body-copy exterior__intro">Four details. One unmistakable silhouette. Follow the form as it emerges from light and shadow.</p>
        </header>

        <div className="exterior__story">
          <figure className="exterior__stage" data-exterior-stage aria-hidden="true">
            <img className="exterior__stage-image story-image" src={MEDIA.exteriorDetail} alt="" loading="lazy" />
            <div className="exterior__stage-scrim" />
            <figcaption className="exterior__stage-caption">
              <span className="exterior__stage-kicker">VELOCITY / Exterior study</span>
              <span className="exterior__stage-title" data-exterior-active-label>Air in motion.</span>
              <span className="exterior__stage-count"><span data-exterior-current>01</span><span> / 04</span></span>
              <span className="exterior__stage-progress"><span data-exterior-progress /></span>
            </figcaption>
          </figure>

          <ol className="exterior__chapters" aria-label="Exterior design story">
            {details.map((detail, index) => (
              <li
                className="exterior-chapter"
                data-exterior-chapter
                data-story-label={detail.chapter}
                id={`exterior-story-${index + 1}`}
                key={detail.label}
              >
                <figure className={`exterior-tile exterior-tile--${detail.crop}`}>
                  <img className="exterior-tile__image story-image story-image--crop" src={MEDIA.exteriorBoard} alt={detail.alt} loading="lazy" />
                  <figcaption className="exterior-tile__label">{detail.imageLabel}</figcaption>
                </figure>
                <div className="exterior-chapter__copy">
                  <p className="overline">Exterior / 0{index + 1}</p>
                  <h3 className="display exterior-chapter__title">{detail.label}</h3>
                  <p className="body-copy">{detail.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

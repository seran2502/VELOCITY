import { MEDIA } from '../assets/media.js';

const metrics = [
  { value: '1.9', count: 1.9, precision: 1, unit: 's', label: '0–100 km/h' },
  { value: '350+', count: 350, suffix: '+', unit: 'km/h', label: 'Top speed' },
  { value: '1,200', count: 1200, unit: 'hp', label: 'Max power' },
  { value: '800', count: 800, unit: 'V', label: 'Architecture' },
];

export default function Performance() {
  return (
    <section className="performance section" id="performance" aria-labelledby="performance-title">
      <img className="performance__image story-image" src={MEDIA.track} alt="VELOCITY concept hypercar accelerating across a cinematic night circuit" loading="lazy" />
      <div className="performance__scrim" aria-hidden="true" />
      <div className="performance__content section__inner">
        <p className="eyebrow"><span className="section-number">05</span> Performance</p>
        <h2 className="display performance__heading" id="performance-title"><span>Instant response.</span><span>Limitless feeling.</span></h2>
        <p className="body-copy performance__text">Pure electric power. Instant torque. An entirely new relationship between driver and machine.</p>
        <div className="performance__metrics" role="list" aria-label="Concept performance specifications">
          {metrics.map((metric) => (
            <div className="metric" key={metric.label} role="listitem" aria-label={`${metric.value} ${metric.unit} — ${metric.label}`}>
              <span className="metric__value">
                <span className="metric__number" data-count={metric.count} data-precision={metric.precision || 0}>{metric.value}</span>
                {metric.suffix && <span className="metric__suffix">{metric.suffix}</span>}
                <span className="metric__unit"> {metric.unit}</span>
              </span>
              <span className="metric__label">{metric.label}</span>
            </div>
          ))}
        </div>
        <p className="performance__disclaimer">Concept specifications — illustrative only, not verified production performance.</p>
      </div>
    </section>
  );
}

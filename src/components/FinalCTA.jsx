import { MEDIA } from '../assets/media.js';

const requests = [
  { label: 'Book your experience', subject: 'Book a VELOCITY experience' },
  { label: 'Request a private viewing', subject: 'Request a VELOCITY private viewing' },
  { label: 'Contact our team', subject: 'Contact VELOCITY' },
];

function mailLink(subject) {
  return `mailto:experiences@velocity.example?subject=${encodeURIComponent(subject)}`;
}

export default function FinalCTA() {
  return (
    <section className="final-cta section" id="contact" aria-labelledby="contact-title">
      <img className="final-cta__image story-image" src={MEDIA.rear} alt="Rear of the matte-black VELOCITY concept car receding into darkness, defined by red LED lights" loading="lazy" />
      <div className="final-cta__scrim" aria-hidden="true" />
      <div className="final-cta__content section__inner">
        <p className="eyebrow"><span className="section-number">09</span> Your invitation</p>
        <h2 className="display final-cta__heading" id="contact-title"><span>Your next chapter</span><span>starts here.</span></h2>
        <p className="body-copy final-cta__copy">Experience the future of electric performance.</p>
        <div className="action-row final-cta__actions">
          {requests.map((request, index) => (
            <a className={`button ${index === 0 ? 'button--primary' : 'button--secondary'}`} href={mailLink(request.subject)} key={request.label}>
              {request.label} <span className="button__arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        <p className="final-cta__note">VELOCITY concept enquiries</p>
      </div>
    </section>
  );
}

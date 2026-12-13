import { useEffect, useRef, useState } from 'react';

const navLinks = [
  ['Explore', '#vehicle-reveal'],
  ['Design', '#design'],
  ['Performance', '#performance'],
  ['Technology', '#technology'],
  ['Contact', '#contact'],
];

export default function Footer() {
  const dialogRef = useRef(null);
  const [policy, setPolicy] = useState('');

  useEffect(() => {
    if (policy && dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal();
  }, [policy]);

  const closeDialog = () => {
    dialogRef.current?.close();
    setPolicy('');
  };

  return (
    <footer className="site-footer" id="footer">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a href="#hero" aria-label="VELOCITY back to top"><img src="/assets/velocity-logo.svg" alt="VELOCITY" width="310" height="48" loading="lazy" /></a>
            <p className="site-footer__tagline">Engineered beyond limits.</p>
          </div>
          <div className="site-footer__groups">
            <nav className="site-footer__group" aria-label="Footer navigation">
              <h2>Navigate</h2>
              <ul className="site-footer__links">
                {navLinks.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
              </ul>
            </nav>
            <div className="site-footer__group">
              <h2>Follow / Legal</h2>
              <ul className="site-footer__links">
                <li><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram website; replace with the official VELOCITY profile">Instagram</a></li>
                <li><a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube website; replace with the official VELOCITY channel">YouTube</a></li>
                <li><button type="button" onClick={() => setPolicy('Privacy Policy')}>Privacy Policy</button></li>
                <li><button type="button" onClick={() => setPolicy('Terms and Conditions')}>Terms and Conditions</button></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>© 2026 VELOCITY. All rights reserved.</span>
          <span>Electric performance, reimagined.</span>
        </div>
      </div>
      <dialog className="legal-dialog" ref={dialogRef} onClose={() => setPolicy('')} aria-labelledby="legal-title">
        <h2 id="legal-title">{policy}</h2>
        <p>VELOCITY is a concept brand presented for creative demonstration. The operating company’s approved {policy.toLowerCase()} must be provided before the site is used for real customer data, transactions, or bookings.</p>
        <button className="legal-dialog__close" type="button" onClick={closeDialog}>Close</button>
      </dialog>
    </footer>
  );
}

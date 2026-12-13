import { useEffect, useState } from 'react';

const links = [
  { label: 'Design', href: '#design' },
  { label: 'Performance', href: '#performance' },
  { label: 'Technology', href: '#technology' },
  { label: 'Explore', href: '#vehicle-reveal' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sections = ['hero', 'design', 'performance', 'technology', 'vehicle-reveal']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-28% 0px -55% 0px', threshold: [0, 0.15, 0.35, 0.6] });
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="site-nav__inner">
        <a className="site-nav__brand" href="#hero" aria-label="VELOCITY home" onClick={closeMenu}>
          <img src="/assets/velocity-logo.svg" alt="VELOCITY" width="310" height="48" />
        </a>
        <button
          className="site-nav__toggle"
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span /><span />
        </button>
        <nav aria-label="Primary navigation">
          <ul id="primary-navigation" className={`site-nav__links${open ? ' is-open' : ''}`}>
            {links.map((link) => {
              const sectionId = link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={active === sectionId ? 'is-active' : ''}
                    aria-current={active === sectionId ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

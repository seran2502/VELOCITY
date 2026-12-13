import { useEffect } from 'react';
import { initSmoothScroll } from './animations/smoothScroll.js';
import { initScrollAnimations } from './animations/scrollAnimations.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import BrandIntro from './components/BrandIntro.jsx';
import Exterior from './components/Exterior.jsx';
import Engineering from './components/Engineering.jsx';
import Performance from './components/Performance.jsx';
import Technology from './components/Technology.jsx';
import Interior from './components/Interior.jsx';
import VehicleReveal from './components/VehicleReveal.jsx';
import FinalCTA from './components/FinalCTA.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  useEffect(() => {
    const stopSmoothScroll = initSmoothScroll();
    const stopScrollAnimations = initScrollAnimations();
    const rail = document.querySelector('.reading-progress__fill');
    if (!rail) return () => {
      stopScrollAnimations();
      stopSmoothScroll();
    };
    const update = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      const progress = available > 0 ? (window.scrollY / available) * 100 : 0;
      rail.style.transform = `scaleX(${Math.min(100, Math.max(0, progress)) / 100})`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      stopScrollAnimations();
      stopSmoothScroll();
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to the experience</a>
      <div className="reading-progress" aria-hidden="true"><span className="reading-progress__fill" /></div>
      <Navbar />
      <main id="main">
        <Hero />
        <BrandIntro />
        <Exterior />
        <Engineering />
        <Performance />
        <Technology />
        <Interior />
        <VehicleReveal />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

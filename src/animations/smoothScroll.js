import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initSmoothScroll() {
  const desktop = window.matchMedia('(min-width: 901px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let lenis = null;
  let frame = null;
  let update = null;

  const stop = () => {
    if (!lenis) return;
    lenis.off('scroll', update);
    gsap.ticker.remove(frame);
    lenis.destroy();
    lenis = null;
    frame = null;
    update = null;
  };

  const sync = () => {
    stop();
    if (!desktop.matches || reducedMotion.matches) return;

    lenis = new Lenis({
      autoRaf: false,
      anchors: true,
      lerp: 0.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      syncTouch: false,
    });
    update = () => ScrollTrigger.update();
    frame = (time) => lenis?.raf(time * 1000);
    lenis.on('scroll', update);
    gsap.ticker.add(frame);
  };

  sync();
  desktop.addEventListener('change', sync);
  reducedMotion.addEventListener('change', sync);

  return () => {
    desktop.removeEventListener('change', sync);
    reducedMotion.removeEventListener('change', sync);
    stop();
  };
}

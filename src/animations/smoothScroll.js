import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initSmoothScroll() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return () => {};

  const lenis = new Lenis({
    autoRaf: false,
    anchors: true,
    lerp: 0.085,
    smoothWheel: true,
    wheelMultiplier: 0.85,
    syncTouch: false,
  });

  const onScroll = () => ScrollTrigger.update();
  const onFrame = (time) => lenis.raf(time * 1000);
  lenis.on('scroll', onScroll);
  gsap.ticker.add(onFrame);
  gsap.ticker.lagSmoothing(1000, 16);

  return () => {
    lenis.off('scroll', onScroll);
    gsap.ticker.remove(onFrame);
    lenis.destroy();
  };
}

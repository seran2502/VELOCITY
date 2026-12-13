import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

function numberLabel(value, precision = 0) {
  const formatted = Number(value).toLocaleString('en-US', {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  });
  return formatted;
}

function revealHeadline(element, mobile = false) {
  const split = SplitText.create(element, {
    type: 'words, chars',
    wordsClass: 'split-word',
    charsClass: 'split-char',
    mask: 'words',
  });
  const targets = mobile ? split.words : split.chars;
  gsap.from(targets, {
    yPercent: 115,
    autoAlpha: 0,
    duration: mobile ? 0.72 : 0.82,
    stagger: mobile ? 0.065 : 0.018,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: element,
      start: 'top 82%',
      once: true,
    },
  });
  return split;
}

export function initScrollAnimations() {
  const context = gsap.context(() => {
    const media = gsap.matchMedia();

    media.add({
      reduce: '(prefers-reduced-motion: reduce)',
      mobile: '(max-width: 900px) and (prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
    }, (conditions) => {
      const { reduce, mobile, desktop } = conditions.conditions;
      if (reduce) return undefined;

      const splits = [];
      const mobileMode = Boolean(mobile);
      const hero = document.querySelector('#hero');

      if (hero) {
        gsap.set('.hero__image', { clipPath: 'inset(100% 0 0 0)', scale: 1.12 });
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
        intro.to('.hero__image', { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.7 })
          .from('.site-nav__brand', { y: -12, autoAlpha: 0, duration: 0.65 }, '-=1.15')
          .from('.site-nav__links li', { y: -12, autoAlpha: 0, duration: 0.45, stagger: 0.07 }, '-=0.45')
          .from('.hero__tagline', { y: 14, autoAlpha: 0, duration: 0.55 }, '-=0.65')
          .from('.hero__title span', { yPercent: 115, autoAlpha: 0, duration: 0.9, stagger: 0.15 }, '-=0.3')
          .from('.hero__subtitle, .hero .action-row', { y: 16, autoAlpha: 0, duration: 0.55, stagger: 0.12 }, '-=0.3')
          .from('.hero__bottom', { autoAlpha: 0, duration: 0.5 }, '-=0.1')
          .to('.hero__scrim', { '--glow-opacity': 0.8, duration: 0.8 }, 0.12);

        gsap.to('.hero__image', {
          yPercent: mobileMode ? 4 : 12,
          scale: mobileMode ? 1.04 : 1.12,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.8 },
        });
        gsap.to('.hero__copy', {
          yPercent: -18,
          autoAlpha: 0.45,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 30%', scrub: 0.8 },
        });
      }

      document.querySelectorAll('.display').forEach((heading) => {
        if (heading.classList.contains('hero__title')) return;
        splits.push(revealHeadline(heading, mobileMode));
      });

      gsap.utils.toArray('.eyebrow, .body-copy, .text-link, .interior__caption, .final-cta__note').forEach((element) => {
        gsap.from(element, {
          y: 22,
          autoAlpha: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });

      gsap.utils.toArray('.exterior-feature, .engineering__list li, .technology__list li, .metric, .site-footer__links li').forEach((group) => {
        gsap.from(group, {
          y: 24,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power2.out',
          scrollTrigger: { trigger: group, start: 'top 86%', once: true },
        });
      });

      gsap.utils.toArray('.brand-intro__image, .exterior__detail img, .technology__visual img, .interior__image img').forEach((image) => {
        gsap.from(image, {
          clipPath: mobileMode ? 'inset(10% 0 10% 0)' : 'inset(0 100% 0 0)',
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: image, start: 'top 78%', once: true },
        });
      });

      gsap.utils.toArray('.brand-intro__image, .engineering__visual img, .technology__visual img').forEach((image, index) => {
        gsap.to(image, {
          yPercent: index % 2 ? -5 : 5,
          ease: 'none',
          scrollTrigger: { trigger: image, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        });
      });

      const metrics = gsap.utils.toArray('.metric__number[data-count]');
      metrics.forEach((node) => {
        const target = Number(node.dataset.count);
        const precision = Number(node.dataset.precision || 0);
        const counter = { value: 0 };
        node.textContent = numberLabel(0, precision);
        gsap.to(counter, {
          value: target,
          duration: 1.35,
          ease: 'power2.out',
          onUpdate: () => { node.textContent = numberLabel(counter.value, precision); },
          scrollTrigger: { trigger: node, start: 'top 85%', once: true },
        });
      });

      if (desktop) {
        const introTimeline = gsap.timeline({
          scrollTrigger: { trigger: '#brand', start: 'top top', end: '+=90%', pin: '.brand-intro__grid', scrub: 1, anticipatePin: 1, invalidateOnRefresh: true },
        });
        introTimeline.fromTo('.brand-intro__image', { xPercent: 14, scale: 0.88 }, { xPercent: -5, scale: 1.04, ease: 'none' }, 0)
          .fromTo('.brand-intro__copy', { y: 22 }, { y: -22, ease: 'none' }, 0);

        const exteriorTimeline = gsap.timeline({
          scrollTrigger: { trigger: '.exterior__gallery', start: 'top 30%', end: '+=70%', pin: '.exterior__gallery', scrub: 1, anticipatePin: 1, invalidateOnRefresh: true },
        });
        exteriorTimeline.fromTo('.exterior-tile', { y: 44, scale: 0.92, autoAlpha: 0.55 }, { y: 0, scale: 1, autoAlpha: 1, stagger: 0.12, ease: 'none' }, 0)
          .fromTo('.exterior__detail img', { scale: 1.12, xPercent: -3 }, { scale: 1, xPercent: 3, ease: 'none' }, 0.15);

        gsap.timeline({
          scrollTrigger: { trigger: '#engineering', start: 'top top', end: '+=75%', pin: '.engineering__visual', scrub: 1, anticipatePin: 1, invalidateOnRefresh: true },
        }).fromTo('.engineering__visual img', { clipPath: 'inset(0 100% 0 0)', scale: 1.12 }, { clipPath: 'inset(0 0 0 0)', scale: 1, ease: 'none' }, 0);

        const performanceTimeline = gsap.timeline({
          scrollTrigger: { trigger: '#performance', start: 'top top', end: '+=90%', pin: '.performance__content', scrub: 1, anticipatePin: 1, invalidateOnRefresh: true },
        });
        performanceTimeline.fromTo('.performance__image', { scale: 1.04, xPercent: 2 }, { scale: 1.18, xPercent: -2, ease: 'none' }, 0)
          .fromTo('.performance__metrics', { y: 30, autoAlpha: 0.65 }, { y: 0, autoAlpha: 1, ease: 'none' }, 0.15);

        const revealTimeline = gsap.timeline({
          scrollTrigger: { trigger: '#vehicle-reveal', start: 'top top', end: '+=85%', pin: '.vehicle-reveal__content', scrub: 1, anticipatePin: 1, invalidateOnRefresh: true },
        });
        revealTimeline.fromTo('.vehicle-reveal__image', { clipPath: 'inset(0 48% 0 48%)', scale: 1.18 }, { clipPath: 'inset(0 0% 0 0%)', scale: 1.03, ease: 'none' }, 0)
          .fromTo('.vehicle-reveal__content', { y: 36 }, { y: -18, ease: 'none' }, 0);
      } else if (mobileMode) {
        gsap.utils.toArray('.hero__bottom, .scroll-cue__line').forEach((element) => {
          gsap.from(element, { y: 12, autoAlpha: 0, duration: 0.55, scrollTrigger: { trigger: element, start: 'top 92%', once: true } });
        });
        gsap.utils.toArray('.performance__image, .vehicle-reveal__image').forEach((image) => {
          gsap.from(image, { scale: 1.08, duration: 1.2, ease: 'power2.out', scrollTrigger: { trigger: image, start: 'top bottom', once: true } });
        });
      }

      const onRefresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', onRefresh, { once: true });
      document.fonts?.ready.then(onRefresh);
      requestAnimationFrame(onRefresh);

      return () => {
        window.removeEventListener('load', onRefresh);
        splits.forEach((split) => split.revert());
      };
    });

    return () => media.revert();
  });

  return () => context.revert();
}

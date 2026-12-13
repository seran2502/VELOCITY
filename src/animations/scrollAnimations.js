import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

function numberLabel(value, precision = 0) {
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  });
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
    yPercent: 112,
    autoAlpha: 0,
    duration: mobile ? 0.68 : 0.8,
    stagger: mobile ? 0.05 : 0.014,
    ease: 'power3.out',
    scrollTrigger: { trigger: element, start: 'top 84%', once: true },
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

      const mobileMode = Boolean(mobile);
      const splits = [];
      const hero = document.querySelector('#hero');
      const heroImage = hero?.querySelector('.hero__image');

      if (hero && heroImage) {
        gsap.set(heroImage, { clipPath: 'inset(100% 0 0 0)', '--story-scale': 1.14 });
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
        intro.to(heroImage, { clipPath: 'inset(0% 0% 0% 0%)', '--story-scale': 1, duration: 1.55 })
          .from('.site-nav__brand', { y: -12, autoAlpha: 0, duration: 0.6 }, '-=1.08')
          .from('.site-nav__links li', { y: -10, autoAlpha: 0, duration: 0.4, stagger: 0.055 }, '-=0.42')
          .from('.hero__tagline', { y: 14, autoAlpha: 0, duration: 0.5 }, '-=0.58')
          .from('.hero__title span', { yPercent: 112, autoAlpha: 0, duration: 0.82, stagger: 0.13 }, '-=0.24')
          .from('.hero__subtitle, .hero .action-row', { y: 15, autoAlpha: 0, duration: 0.5, stagger: 0.1 }, '-=0.28')
          .from('.hero__bottom', { autoAlpha: 0, duration: 0.45 }, '-=0.08')
          .to('.hero__scrim', { '--glow-opacity': 0.75, duration: 0.7 }, 0.1);

        gsap.to(heroImage, {
          '--story-y': mobileMode ? '18px' : '42px',
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: mobileMode ? 0.3 : 0.65 },
        });
        gsap.to('.hero__copy', {
          yPercent: -14,
          autoAlpha: 0.5,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 28%', scrub: 0.65 },
        });
      }

      document.querySelectorAll('.display').forEach((heading) => {
        if (heading.classList.contains('hero__title')) return;
        splits.push(revealHeadline(heading, mobileMode));
      });

      gsap.utils.toArray('.eyebrow, .body-copy, .text-link, .interior__caption, .final-cta__note').forEach((element) => {
        gsap.from(element, {
          y: mobileMode ? 14 : 20,
          autoAlpha: 0,
          duration: 0.62,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });

      gsap.utils.toArray('.exterior-chapter, .engineering__list li, .technology__list li, .metric, .site-footer__links li').forEach((element) => {
        gsap.from(element, {
          y: mobileMode ? 18 : 26,
          autoAlpha: 0,
          duration: 0.62,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 84%', once: true },
        });
      });

      // A small, consistent 2.5D drift gives every bundled vehicle image a sense of depth.
      gsap.utils.toArray('.story-image:not(.hero__image)').forEach((image, index) => {
        const travel = mobileMode ? 15 : 34;
        const tilt = mobileMode ? 0.25 : 0.85;
        const direction = index % 2 ? -1 : 1;
        gsap.fromTo(image, {
          '--story-y': `${travel}px`,
          '--story-scale': mobileMode ? 1.055 : 1.095,
          '--story-rotate-y': `${direction * tilt}deg`,
        }, {
          '--story-y': `${-travel}px`,
          '--story-scale': mobileMode ? 1.025 : 1.035,
          '--story-rotate-y': `${-direction * tilt}deg`,
          ease: 'none',
          scrollTrigger: {
            trigger: image.closest('[data-story-scene]') || image.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: mobileMode ? 0.25 : 0.55,
          },
        });
      });

      gsap.utils.toArray('.story-image:not(.hero__image)').forEach((image) => {
        gsap.fromTo(image, {
          clipPath: mobileMode ? 'inset(8% 0 8% 0)' : 'inset(0 0 100% 0)',
        }, {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: mobileMode ? 0.82 : 1.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: image, start: 'top 84%', once: true },
        });
      });

      const engineeringScene = document.querySelector('#engineering');
      const assembledImage = engineeringScene?.querySelector('.engineering__image--assembled');
      const explodedImage = engineeringScene?.querySelector('.engineering__image--exploded');
      const engineeringProgress = engineeringScene?.querySelector('[data-engineering-progress]');
      if (engineeringScene && assembledImage && explodedImage && engineeringProgress) {
        gsap.set(assembledImage, { autoAlpha: 1, scale: 1 });
        gsap.set(explodedImage, { autoAlpha: 0, scale: 1.035, y: mobileMode ? 12 : 22, transformOrigin: '50% 50%' });
        gsap.set(engineeringProgress, { scaleX: 0, transformOrigin: 'left center' });

        const transition = gsap.timeline({
          scrollTrigger: {
            trigger: engineeringScene,
            start: 'top 78%',
            end: 'bottom 28%',
            scrub: mobileMode ? 0.24 : 0.5,
          },
        });
        transition.to(assembledImage, { autoAlpha: 0.08, scale: 0.99, duration: 1, ease: 'none' }, 0)
          .to(explodedImage, { autoAlpha: 1, scale: 1, y: 0, duration: 1, ease: 'none' }, 0)
          .to(engineeringProgress, { scaleX: 1, duration: 1, ease: 'none' }, 0);
      }

      const exteriorStage = document.querySelector('[data-exterior-stage]');
      const exteriorCurrent = exteriorStage?.querySelector('[data-exterior-current]');
      const exteriorLabel = exteriorStage?.querySelector('[data-exterior-active-label]');
      const exteriorProgress = exteriorStage?.querySelector('[data-exterior-progress]');
      gsap.utils.toArray('[data-exterior-chapter]').forEach((chapter, index) => {
        const activate = () => {
          if (exteriorStage) exteriorStage.dataset.active = String(index + 1);
          if (exteriorCurrent) exteriorCurrent.textContent = `0${index + 1}`;
          if (exteriorLabel) exteriorLabel.textContent = chapter.dataset.storyLabel;
          if (exteriorProgress) exteriorProgress.style.transform = `scaleX(${(index + 1) / 4})`;
        };
        ScrollTrigger.create({
          trigger: chapter,
          start: 'top 30%',
          end: 'bottom 35%',
          onEnter: activate,
          onEnterBack: activate,
        });
      });

      const metricNodes = gsap.utils.toArray('.metric__number[data-count]');
      metricNodes.forEach((node) => {
        const target = Number(node.dataset.count);
        const precision = Number(node.dataset.precision || 0);
        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 1.25,
          ease: 'power2.out',
          onUpdate: () => { node.textContent = numberLabel(counter.value, precision); },
          scrollTrigger: { trigger: node, start: 'top 85%', once: true },
        });
      });

      if (desktop) {
        const revealImage = document.querySelector('.vehicle-reveal__image');
        if (revealImage) {
          gsap.to(revealImage, {
            '--story-scale': 1.12,
            '--story-rotate-y': '0deg',
            ease: 'none',
            scrollTrigger: { trigger: '#vehicle-reveal', start: 'top bottom', end: 'bottom top', scrub: 0.65 },
          });
        }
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

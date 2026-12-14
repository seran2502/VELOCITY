import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations() {
  const context = gsap.context(() => {
    const media = gsap.matchMedia();

    media.add({
      reduce: '(prefers-reduced-motion: reduce)',
      mobile: '(max-width: 1000px) and (prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 1001px) and (prefers-reduced-motion: no-preference)',
    }, (conditions) => {
      const { reduce, mobile } = conditions.conditions;
      if (reduce) return undefined;

      const isMobile = Boolean(mobile);
      const choiceListeners = [];
      const hero = document.querySelector('#hero');
      const heroImage = hero?.querySelector('.hero__image');
      if (hero && heroImage) {
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
        intro.fromTo(heroImage, { scale: 1.08, autoAlpha: 0.68 }, { scale: 1, autoAlpha: 1, duration: 0.9 })
          .from('.site-nav__brand', { y: -10, autoAlpha: 0, duration: 0.35 }, '-=0.55')
          .from('.hero__tagline', { y: 12, autoAlpha: 0, duration: 0.32 }, '-=0.35')
          .from('.hero__title span', { yPercent: 38, autoAlpha: 0, duration: 0.52, stagger: 0.11 }, '-=0.18')
          .from('.hero__subtitle, .hero .action-row', { y: 10, autoAlpha: 0, duration: 0.32, stagger: 0.07 }, '-=0.16');

        gsap.to(heroImage, {
          scale: isMobile ? 1.045 : 1.075,
          yPercent: isMobile ? 2 : 4,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: isMobile ? 0.18 : 0.28 },
        });
        gsap.to('.hero__copy', {
          yPercent: -8,
          autoAlpha: 0.58,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 22%', scrub: 0.25 },
        });
      }

      const stage = document.querySelector('[data-vehicle-stage]');
      const images = gsap.utils.toArray('[data-story-image]');
      const chapters = gsap.utils.toArray('[data-story-chapter]');
      const stageLabel = document.querySelector('[data-stage-label]');
      const stageCurrent = document.querySelector('[data-stage-current]');
      const stageProgress = document.querySelector('[data-stage-progress]');
      const choiceButtons = gsap.utils.toArray('[data-stage-choice]');

      if (stage && images.length && chapters.length) {
        const initial = images.find((image) => image.dataset.storyImage === stage.dataset.active) || images[0];
        gsap.set(images, { autoAlpha: 0, scale: 1.045, transformPerspective: 1200, transformOrigin: '50% 50%' });
        gsap.set(initial, { autoAlpha: 1, scale: 1, x: 0, rotationY: 0 });

        const setStage = (key, label, alt, index) => {
          const next = images.find((image) => image.dataset.storyImage === key);
          if (!next) return;

          if (stageLabel && label && stageLabel.textContent !== label) stageLabel.textContent = label;
          if (stageCurrent && Number.isFinite(index)) {
            const current = String(index + 1).padStart(2, '0');
            if (stageCurrent.textContent !== current) stageCurrent.textContent = current;
          }
          if (stageProgress && Number.isFinite(index) && stage.dataset.progressIndex !== String(index)) {
            stage.dataset.progressIndex = String(index);
            gsap.to(stageProgress, { scaleX: (index + 1) / chapters.length, duration: 0.26, ease: 'power2.out', overwrite: true });
          }
          if (alt && stage.getAttribute('aria-label') !== alt) stage.setAttribute('aria-label', alt);
          choiceButtons.forEach((button) => {
            const pressed = String(button.dataset.stageChoice === key);
            if (button.getAttribute('aria-pressed') !== pressed) button.setAttribute('aria-pressed', pressed);
          });

          if (stage.dataset.active === key) {
            if (Number.isFinite(index)) stage.dataset.activeIndex = String(index);
            return;
          }
          const previous = images.find((image) => image.classList.contains('is-active'));
          const activeIndex = Number(stage.dataset.activeIndex);
          const direction = Number.isFinite(index) && Number.isFinite(activeIndex) && index < activeIndex ? -1 : 1;
          stage.dataset.active = key;
          stage.dataset.activeIndex = String(Number.isFinite(index) ? index : 0);
          images.forEach((image) => image.classList.toggle('is-active', image === next));

          if (previous && previous !== next) {
            gsap.to(previous, {
              autoAlpha: 0,
              scale: 0.985,
              x: isMobile ? 0 : direction * 12,
              rotationY: isMobile ? 0 : direction * 1.4,
              duration: isMobile ? 0.2 : 0.24,
              ease: 'power2.inOut',
              overwrite: true,
            });
          }
          gsap.fromTo(next, {
            autoAlpha: 0,
            scale: isMobile ? 1.055 : 1.075,
            x: isMobile ? 0 : direction * -18,
            rotationY: isMobile ? 0 : direction * -2.2,
          }, {
            autoAlpha: 1,
            scale: 1,
            x: 0,
            rotationY: 0,
            duration: isMobile ? 0.34 : 0.44,
            ease: 'power3.out',
            overwrite: true,
          });
        };

        const activateChapter = (chapter) => {
          const index = chapters.indexOf(chapter);
          setStage(chapter.dataset.stageKey, chapter.dataset.storyLabel, chapter.dataset.storyAlt, index);
        };

        chapters.forEach((chapter) => {
          ScrollTrigger.create({
            trigger: chapter,
            start: isMobile ? 'top 58%' : 'top 55%',
            end: isMobile ? 'bottom 42%' : 'bottom 45%',
            onEnter: () => activateChapter(chapter),
            onEnterBack: () => activateChapter(chapter),
          });

          const revealTargets = chapter.querySelectorAll('.eyebrow, .vehicle-story__heading, .body-copy, .vehicle-story__quote, .vehicle-story__feature-list, .vehicle-story__note, .vehicle-story__view-controls, .vehicle-story__chapter-inner > .button');
          if (revealTargets.length) {
            gsap.fromTo(revealTargets, { y: isMobile ? 14 : 20, autoAlpha: 0 }, {
              y: 0,
              autoAlpha: 1,
              duration: isMobile ? 0.34 : 0.42,
              stagger: 0.045,
              ease: 'power3.out',
              scrollTrigger: { trigger: chapter, start: 'top 78%', once: true },
            });
          }
        });

        const engineeringChapter = document.querySelector('#engineering');
        if (engineeringChapter) {
          const setEngineeringFrame = (key) => {
            const frame = images.find((image) => image.dataset.storyImage === key);
            if (frame) setStage(key, frame.dataset.storyLabel, frame.dataset.storyAlt, chapters.indexOf(engineeringChapter));
          };
          ScrollTrigger.create({
            trigger: engineeringChapter,
            start: 'top 72%',
            end: 'bottom 28%',
            onEnter: () => setEngineeringFrame('engineering'),
            onEnterBack: () => setEngineeringFrame('engineering-exploded'),
            onUpdate: (self) => {
              if (!self.isActive) return;
              const exploded = self.progress >= 0.52;
              setEngineeringFrame(exploded ? 'engineering-exploded' : 'engineering');
            },
            onLeave: () => { if (stage.dataset.active.startsWith('engineering')) setEngineeringFrame('engineering-exploded'); },
            onLeaveBack: () => { if (stage.dataset.active.startsWith('engineering')) setEngineeringFrame('engineering'); },
          });
        }

        choiceButtons.forEach((button) => {
          const onChoice = () => {
            const chosen = images.find((image) => image.dataset.storyImage === button.dataset.stageChoice);
            const index = chapters.findIndex((chapter) => chapter.dataset.stageKey === button.dataset.stageChoice);
            if (chosen) setStage(button.dataset.stageChoice, chosen.dataset.storyLabel, chosen.dataset.storyAlt, index);
          };
          button.addEventListener('click', onChoice);
          choiceListeners.push([button, onChoice]);
        });

        gsap.utils.toArray('[data-performance-beat]').forEach((beat) => {
          gsap.fromTo(beat, { y: isMobile ? 16 : 22, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: isMobile ? 0.32 : 0.4,
            ease: 'power3.out',
            scrollTrigger: { trigger: beat, start: 'top 76%', once: true },
          });
        });

        const firstChapter = chapters[0];
        if (firstChapter) activateChapter(firstChapter);
      }

      const onRefresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', onRefresh, { once: true });
      document.fonts?.ready.then(onRefresh);
      requestAnimationFrame(onRefresh);

      return () => {
        window.removeEventListener('load', onRefresh);
        choiceListeners.forEach(([button, handler]) => button.removeEventListener('click', handler));
      };
    });

    return () => media.revert();
  });

  return () => context.revert();
}

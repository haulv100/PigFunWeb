import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/motion';

function initMotion() {
  document.documentElement.classList.add('js-ready');

  if (prefersReducedMotion()) {
    document.querySelectorAll('.reveal').forEach((el) => {
      el.classList.add('is-visible');
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 28 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.85,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
        onStart: () => el.classList.add('is-visible'),
      },
    );
  });

  const hero = document.querySelector('[data-hero]');
  if (hero) {
    gsap.from(hero.querySelectorAll('[data-hero-item]'), {
      autoAlpha: 0,
      y: 24,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power2.out',
      delay: 0.1,
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMotion);
} else {
  initMotion();
}

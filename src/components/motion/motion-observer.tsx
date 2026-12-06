'use client';

import { useEffect } from 'react';

const EASE_OUT = (t: number) => 1 - Math.pow(1 - t, 4);

/** "300+" → counts 0→300 and keeps "+"; "4년" keeps "년". Non-numeric text is left alone. */
function countUp(el: HTMLElement) {
  const text = el.dataset.countTarget ?? el.textContent ?? '';
  const match = /^(\d+)([\s\S]*)$/.exec(text.trim());
  if (!match) return;
  el.dataset.countTarget = text;
  const target = Number(match[1]);
  const suffix = match[2];
  const duration = 1400;
  const start = performance.now();

  const frame = (now: number) => {
    const progress = Math.min(1, (now - start) / duration);
    el.textContent = `${Math.round(target * EASE_OUT(progress))}${suffix}`;
    if (progress < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

/**
 * One observer for the page: elements marked data-reveal get .is-in when they
 * enter the viewport (CSS does the motion), and data-count figures count up.
 */
export function MotionObserver() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const countEls = document.querySelectorAll<HTMLElement>('[data-count]');

    if (reduce || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          const replay = el.hasAttribute('data-replay');
          if (!entry.isIntersecting) {
            // replayable figures reset once fully out of view, so they run again next visit
            if (replay && entry.intersectionRatio === 0) el.classList.remove('is-in');
            continue;
          }
          if (el.hasAttribute('data-reveal')) el.classList.add('is-in');
          if (el.hasAttribute('data-count')) countUp(el);
          if (!replay) observer.unobserve(el);
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: [0, 0.12] },
    );

    revealEls.forEach((el) => observer.observe(el));
    countEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}

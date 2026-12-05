'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// @studio-freight/lenis is deprecated and renamed to lenis; same API.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// Osmo's layer depths: how far (yPercent) each layer drifts while its container scrolls away.
const LAYERS = [
  { layer: '1', yPercent: 70 },
  { layer: '2', yPercent: 55 },
  { layer: '3', yPercent: 40 },
  { layer: '4', yPercent: 10 },
];

/** Smooth scrolling plus parallax for any `[data-parallax-layers]` container on the page. Renders nothing. */
export function ParallaxComponent() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const timelines = [...document.querySelectorAll('[data-parallax-layers]')].map((trigger) => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger, start: '0% 0%', end: '100% 0%', scrub: 0 },
      });
      LAYERS.forEach(({ layer, yPercent }, idx) => {
        const targets = trigger.querySelectorAll(`[data-parallax-layer="${layer}"]`);
        if (targets.length) tl.to(targets, { yPercent, ease: 'none' }, idx === 0 ? undefined : '<');
      });
      return tl;
    });

    const lenis = new Lenis({ autoToggle: true });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      // Only our own triggers: killing every ScrollTrigger would break other GSAP sections.
      timelines.forEach((tl) => {
        tl.scrollTrigger?.kill();
        tl.kill();
      });
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}

export default ParallaxComponent;

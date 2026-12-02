import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// Adjust these values to change the weight and intensity of the scenes.
export const CONFIG = { duration: 1, ease: 'power3.out', stagger: 0.12, scrub: 1, parallax: 70, grain: true, cursor: false, horizontalScroll: true };

export function initAnimations(root) {
  if (!root) return () => {};
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line', { yPercent: 110, opacity: 0, filter: 'blur(12px)', stagger: CONFIG.stagger, duration: CONFIG.duration, ease: CONFIG.ease, delay: 0.3 });
      gsap.to('.hero-ball', { rotation: 28, scale: 1.7, filter: 'blur(12px)', opacity: 0, scrollTrigger: { trigger: '.stadium-hero', start: 'top top', end: 'bottom top', scrub: CONFIG.scrub } });
      gsap.from('.category-tile', { opacity: 0, clipPath: 'inset(0 100% 0 0)', stagger: 0.08, duration: 0.9, scrollTrigger: { trigger: '.category-mosaic', start: 'top 85%' } });
      gsap.from('.story-copy', { y: CONFIG.parallax, opacity: 0, duration: CONFIG.duration, scrollTrigger: { trigger: '.story-scene', start: 'top 80%' } });
      const path = root.querySelector('.seam-track path');
      if (path) { const length = path.getTotalLength(); gsap.set(path, { strokeDasharray: length, strokeDashoffset: length }); gsap.to(path, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: CONFIG.scrub } }); }
    }, root);
    return () => ctx.revert();
  });
  mm.add('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const ctx = gsap.context(() => {
      if (CONFIG.horizontalScroll) { const rail = root.querySelector('.highlight-rail'); const section = root.querySelector('.highlights-scene'); const distance = () => Math.max(0, rail.scrollWidth - rail.clientWidth); if (distance() > 0) gsap.to(rail, { x: () => -distance(), ease: 'none', scrollTrigger: { trigger: section, start: 'top top', end: () => '+=' + distance(), pin: true, scrub: CONFIG.scrub, invalidateOnRefresh: true } }); }
    }, root); return () => ctx.revert();
  });
  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh); window.addEventListener('load', refresh); window.addEventListener('resize', refresh);
  return () => { mm.revert(); window.removeEventListener('load', refresh); window.removeEventListener('resize', refresh); };
}

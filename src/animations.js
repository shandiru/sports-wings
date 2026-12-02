import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export const CONFIG = { duration: 1.1, ease: 'expo.out', stagger: 0.14, scrub: 1, pinStatement: true, pinProducts: true, imageParallax: true };

export function initAnimations(root) {
  if (!root) return () => {};
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-words h1, .hero-lede, .home-actions', { y: 28, opacity: 0, duration: CONFIG.duration, stagger: CONFIG.stagger, ease: CONFIG.ease });
      gsap.to('.hero-photo img', { scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.shop-hero', start: 'top top', end: 'bottom top', scrub: CONFIG.scrub } });
      gsap.from('.home-visit h2', { y: 32, opacity: 0, duration: CONFIG.duration, ease: CONFIG.ease, scrollTrigger: { trigger: '.home-visit', start: 'top 80%' } });
    }, root);
    return () => ctx.revert();
  });
  media.add('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const ctx = gsap.context(() => {
      if (CONFIG.pinStatement) gsap.from('.home-statement h2', { opacity: .22, yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.home-statement', start: 'top top', end: '+=360', pin: true, scrub: CONFIG.scrub, invalidateOnRefresh: true } });
      if (CONFIG.imageParallax) gsap.utils.toArray('.sport-art img, .gear-image img').forEach(img => gsap.from(img, { scale: 1.15, scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: CONFIG.scrub } }));
    }, root);
    return () => ctx.revert();
  });
  const refresh = () => ScrollTrigger.refresh();
  root.querySelectorAll('img').forEach(img => img.addEventListener('load', refresh));
  document.fonts?.ready.then(refresh); window.addEventListener('resize', refresh);
  return () => { media.revert(); root.querySelectorAll('img').forEach(img => img.removeEventListener('load', refresh)); window.removeEventListener('resize', refresh); };
}

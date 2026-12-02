import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
gsap.registerEase('sw-out', (t) => 1 - Math.pow(1 - t, 4));
gsap.registerEase('sw-in', (t) => t * t);
gsap.registerEase('sw-tactile', (t) => 1 - Math.pow(1 - t, 3));

export const CONFIG = { duration: 1.1, ease: 'sw-out', tactile: .22, stagger: .12, scrub: .8, pinStatement: true, pinProducts: true, imageParallax: true };

export function initAnimations(root) {
  if (!root) return () => {};
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-words h1 .hero-line > span', { yPercent: 108 }, { yPercent: 0, duration: CONFIG.duration, stagger: CONFIG.stagger, ease: CONFIG.ease, immediateRender: false });
      gsap.fromTo('.hero-lede, .home-actions', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: CONFIG.duration, stagger: CONFIG.stagger, ease: CONFIG.ease, immediateRender: false });
      gsap.to('.hero-photo img', { scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.shop-hero', start: 'top top', end: 'bottom top', scrub: CONFIG.scrub } });
      gsap.fromTo('.home-visit h2', { y: 28 }, { y: 0, duration: CONFIG.duration, ease: CONFIG.ease, immediateRender: false, scrollTrigger: { trigger: '.home-visit', start: 'top 80%' } });
      gsap.fromTo('.sport-tile', { clipPath: 'inset(14% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: .8, stagger: .08, ease: CONFIG.ease, immediateRender: false, scrollTrigger: { trigger: '.sport-layout', start: 'top 82%' } });
      gsap.fromTo('.bat-guide-list article', { x: -12 }, { x: 0, duration: .55, stagger: .11, ease: CONFIG.ease, immediateRender: false, scrollTrigger: { trigger: '.bat-guide-list', start: 'top 82%' } });
      gsap.fromTo('.kit-sheet li', { borderColor: 'transparent', x: -10 }, { borderColor: 'rgba(0,0,0,.4)', x: 0, duration: .5, stagger: .13, ease: CONFIG.ease, immediateRender: false, scrollTrigger: { trigger: '.kit-sheet', start: 'top 82%' } });
    }, root);
    return () => ctx.revert();
  });
  media.add('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const ctx = gsap.context(() => {
      if (CONFIG.pinStatement) gsap.fromTo('.home-statement h2, .home-statement h2 span', { color: '#CE964B' }, { color: '#FEDD6C', ease: 'none', scrollTrigger: { trigger: '.home-statement', start: 'top top', end: '+=360', pin: true, scrub: CONFIG.scrub, invalidateOnRefresh: true } });
      if (CONFIG.imageParallax) gsap.utils.toArray('.sport-art img, .gear-image img').forEach(img => gsap.from(img, { scale: 1.15, scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: CONFIG.scrub } }));
      if (CONFIG.pinProducts) {
        const rail = root.querySelector('.gear-rail');
        if (rail && rail.scrollWidth > rail.clientWidth + 8) {
          const cards = rail.querySelectorAll('.gear-item');
          const setSkew = gsap.quickSetter(cards, 'skewX', 'deg');
          const section = root.querySelector('.cricket-shelf');
          gsap.to(rail, { x: () => -(rail.scrollWidth - rail.clientWidth), ease: 'none', scrollTrigger: { id: 'cricket-rail', trigger: section, start: 'top 110px', end: () => `+=${rail.scrollWidth - rail.clientWidth}`, pin: section.querySelector('.home-wrap'), scrub: CONFIG.scrub, invalidateOnRefresh: true, anticipatePin: 1, onUpdate: self => setSkew(gsap.utils.clamp(-2.2, 2.2, self.getVelocity() / -1800)), onLeave: () => setSkew(0), onLeaveBack: () => setSkew(0) } });
        }
      }
    }, root);
    return () => ctx.revert();
  });
  const refresh = () => ScrollTrigger.refresh();
  root.querySelectorAll('img').forEach(img => img.addEventListener('load', refresh));
  document.fonts?.ready.then(refresh); window.addEventListener('resize', refresh);
  return () => { media.revert(); root.querySelectorAll('img').forEach(img => img.removeEventListener('load', refresh)); window.removeEventListener('resize', refresh); };
}

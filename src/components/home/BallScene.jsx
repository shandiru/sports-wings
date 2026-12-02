import { useEffect, useRef, useState } from 'react';

export default function BallScene() {
  const [Canvas, setCanvas] = useState(null);
  const host = useRef(null);
  const [webgl, setWebgl] = useState(false);
  useEffect(() => {
    const root = host.current;
    const sections = [...document.querySelectorAll('.shop-hero,.home-statement,.bat-help')];
    const update = () => {
      const center = innerHeight * .52;
      const current = sections.find(section => {
        const rect = section.getBoundingClientRect();
        return rect.top <= center && rect.bottom >= center;
      });
      const scene = current?.classList.contains('home-statement') ? 'statement' : current?.classList.contains('bat-help') ? 'bat' : current ? 'hero' : 'off';
      root.dataset.scene = scene;
      root.querySelector('.ball-poster').dataset.scene = scene;
    };
    const observer = new IntersectionObserver(update, { threshold: [0, .01, .2, .5, .8] });
    sections.forEach(section => observer.observe(section));
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => { observer.disconnect(); window.removeEventListener('scroll', update); };
  }, []);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.hardwareConcurrency || 2) < 4 || (navigator.deviceMemory || 2) < 4) return;
    let idle;
    const load = () => import('./BallCanvas.jsx').then(m => setCanvas(() => m.default)).catch(() => {});
    idle = window.requestIdleCallback ? requestIdleCallback(load, { timeout: 1800 }) : setTimeout(load, 900);
    return () => { window.cancelIdleCallback?.(idle); clearTimeout(idle); };
  }, []);
  return <div ref={host} className={`ball-scene${webgl ? ' has-webgl' : ''}`} data-scene="hero" aria-hidden="true"><div className="ball-poster"/>{Canvas && <Canvas onReady={() => setWebgl(true)}/>}</div>;
}

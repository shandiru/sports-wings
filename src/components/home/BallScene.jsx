import { useEffect, useState } from 'react';

export default function BallScene() {
  const [Canvas, setCanvas] = useState(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.hardwareConcurrency || 2) < 4 || (navigator.deviceMemory || 2) < 4) return;
    let idle;
    const load = () => import('./BallCanvas.jsx').then(m => setCanvas(() => m.default)).catch(() => {});
    idle = window.requestIdleCallback ? requestIdleCallback(load, { timeout: 1800 }) : setTimeout(load, 900);
    return () => { window.cancelIdleCallback?.(idle); clearTimeout(idle); };
  }, []);
  return <div className="ball-scene" aria-hidden="true"><div className="ball-poster"/>{Canvas && <Canvas/>}</div>;
}

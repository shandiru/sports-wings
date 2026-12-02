import { lazy, Suspense } from 'react';

const BallCanvas = lazy(() => import('./BallCanvas.jsx'));

export default function BallScene() {
  return <div className="ball-scene" aria-hidden="true"><div className="ball-poster"/><Suspense fallback={null}><BallCanvas /></Suspense></div>;
}

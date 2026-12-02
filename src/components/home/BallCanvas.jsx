import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function leatherMaps() {
  const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ce964b'; ctx.fillRect(0, 0, 256, 256);
  let seed = 72; const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 7200; i++) { ctx.fillStyle = `rgba(0,0,0,${rand() * .1})`; ctx.fillRect(rand() * 256, rand() * 256, 1.2, 1.2); }
  return new THREE.CanvasTexture(canvas);
}

export default function BallCanvas() {
  const host = useRef(null);
  useEffect(() => {
    const root = host.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const capable = (navigator.hardwareConcurrency || 2) >= 4 && (navigator.deviceMemory || 2) >= 4;
    if (reduce || !capable) return undefined;
    let renderer, raf = 0, inView = true, disposed = false;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5)); renderer.setSize(root.clientWidth, root.clientHeight, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace; root.appendChild(renderer.domElement);
    } catch { return undefined; }
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, root.clientWidth / root.clientHeight, .1, 40); camera.position.set(0, 0, 6.3);
    scene.add(new THREE.HemisphereLight(0xfedd6c, 0x000000, 1.7));
    const key = new THREE.DirectionalLight(0xffe0a0, 3.2); key.position.set(-3, 4, 5); scene.add(key);
    const rim = new THREE.PointLight(0xc9963f, 18, 12); rim.position.set(3, 1.5, -2); scene.add(rim);
    const ball = new THREE.Group(); scene.add(ball);
    const leather = leatherMaps(); leather.colorSpace = THREE.SRGBColorSpace; leather.wrapS = leather.wrapT = THREE.RepeatWrapping; leather.repeat.set(2, 1);
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(1.25, 64, 48), new THREE.MeshStandardMaterial({ map: leather, roughness: .76, bumpMap: leather, bumpScale: .024, color: 0xffffff })); ball.add(sphere);
    const points = [];
    for (let i = 0; i <= 120; i++) { const t = i / 120 * Math.PI * 2; const lat = .22 * Math.sin(t * 2); points.push(new THREE.Vector3(1.263 * Math.cos(lat) * Math.cos(t), 1.263 * Math.sin(lat), 1.263 * Math.cos(lat) * Math.sin(t))); }
    const seamPath = new THREE.CatmullRomCurve3(points); const seam = new THREE.Mesh(new THREE.TubeGeometry(seamPath, 180, .025, 8, false), new THREE.MeshStandardMaterial({ color: 0xfedd6c, roughness: .6 })); ball.add(seam);
    const stitchMat = new THREE.MeshStandardMaterial({ color: 0xfedd6c, roughness: .64 });
    for (let i = 0; i < 42; i++) { const p = seamPath.getPointAt(i / 42); const tangent = seamPath.getTangentAt(i / 42); const stitch = new THREE.Mesh(new THREE.BoxGeometry(.052, .018, .026), stitchMat); stitch.position.copy(p); stitch.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), tangent); ball.add(stitch); }
    const obs = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; if (inView) render(); }); obs.observe(root);
    let scroll = 0, px = 0, py = 0, mx = 0, my = 0; const start = performance.now();
    const onScroll = () => { scroll = Math.min(1, Math.max(0, window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))); };
    const onMove = (e) => { const r = root.getBoundingClientRect(); px = ((e.clientX - r.left) / r.width - .5) * .14; py = ((e.clientY - r.top) / r.height - .5) * .14; };
    const render = () => { if (disposed || !inView || document.hidden) return; const t = (performance.now() - start) * .001; mx += (px - mx) * .035; my += (py - my) * .035; ball.rotation.y = t * .12 + scroll * 2.2 + mx; ball.rotation.x = Math.sin(t * .22) * .08 + my; camera.position.z = 6.3 - scroll * .28; renderer.render(scene, camera); raf = requestAnimationFrame(render); };
    document.addEventListener('visibilitychange', render); window.addEventListener('scroll', onScroll, { passive: true }); root.addEventListener('pointermove', onMove, { passive: true });
    onScroll(); render();
    const resize = new ResizeObserver(() => { if (!root.clientWidth || !root.clientHeight) return; camera.aspect = root.clientWidth / root.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(root.clientWidth, root.clientHeight, false); }); resize.observe(root);
    return () => { disposed = true; cancelAnimationFrame(raf); obs.disconnect(); resize.disconnect(); document.removeEventListener('visibilitychange', render); window.removeEventListener('scroll', onScroll); root.removeEventListener('pointermove', onMove); renderer.dispose(); leather.dispose(); scene.traverse(o => { o.geometry?.dispose(); if (Array.isArray(o.material)) o.material.forEach(m => m.dispose()); else o.material?.dispose(); }); renderer.domElement.remove(); };
  }, []);
  return <div ref={host} className="ball-canvas"/>;
}

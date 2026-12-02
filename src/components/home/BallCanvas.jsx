import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function makeMaps() {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d'); ctx.fillStyle = '#ce964b'; ctx.fillRect(0, 0, 256, 256);
  let seed = 72; const rand = () => { seed = seed * 16807 % 2147483647; return seed / 2147483647; };
  for (let i=0;i<11000;i++) { const a = rand()*.16; ctx.fillStyle=`rgba(0,0,0,${a})`; ctx.fillRect(rand()*256,rand()*256,1+rand()*2,1+rand()*2); }
  const color = new THREE.CanvasTexture(canvas); color.colorSpace = THREE.SRGBColorSpace;
  const bump = new THREE.CanvasTexture(canvas); return { color, bump };
}

export default function BallCanvas() {
  const host = useRef(null);
  useEffect(() => {
    const root = host.current; let renderer;
    try { renderer = new THREE.WebGLRenderer({ alpha:true, antialias:false, powerPreference:'low-power' }); }
    catch { return undefined; }
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.35)); renderer.setSize(innerWidth,innerHeight,false); renderer.outputColorSpace=THREE.SRGBColorSpace; root.appendChild(renderer.domElement);
    const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(34,innerWidth/innerHeight,.1,40); camera.position.z=7;
    scene.add(new THREE.HemisphereLight(0xfedd6c,0x000000,1.45));
    const key=new THREE.DirectionalLight(0xce964b,3.2); key.position.set(-3,4,5); scene.add(key);
    const rim=new THREE.PointLight(0xfedd6c,12,12); rim.position.set(3,1.5,-2); scene.add(rim);
    const maps=makeMaps(), mat=new THREE.MeshStandardMaterial({map:maps.color,bumpMap:maps.bump,roughness:.79,bumpScale:.035});
    const ball=new THREE.Group(); scene.add(ball);
    const sphere=new THREE.Mesh(new THREE.SphereGeometry(1.16,64,48),mat); ball.add(sphere);
    const points=[]; for(let i=0;i<=140;i++){const t=i/140*Math.PI*2,lat=.22*Math.sin(t*2);points.push(new THREE.Vector3(1.174*Math.cos(lat)*Math.cos(t),1.174*Math.sin(lat),1.174*Math.cos(lat)*Math.sin(t)));}
    const path=new THREE.CatmullRomCurve3(points), seamMat=new THREE.MeshStandardMaterial({color:0xfedd6c,roughness:.58});
    ball.add(new THREE.Mesh(new THREE.TubeGeometry(path,180,.025,8,false),seamMat));
    const stitchMat=new THREE.MeshStandardMaterial({color:0x000000,roughness:.8});
    for(let i=0;i<52;i++){const p=path.getPointAt(i/52),t=path.getTangentAt(i/52),s=new THREE.Mesh(new THREE.BoxGeometry(.047,.012,.02),stitchMat);s.position.copy(p);s.quaternion.setFromUnitVectors(new THREE.Vector3(1,0,0),t);ball.add(s);}
    // Simplified willow bat, built from palette materials and a procedural grain map.
    const bat=new THREE.Group(); bat.visible=false; scene.add(bat);
    const blade=new THREE.Mesh(new THREE.BoxGeometry(.62,2.8,.22,8,24,4),new THREE.MeshStandardMaterial({color:0xce964b,roughness:.72,bumpMap:maps.bump,bumpScale:.025})); blade.position.y=-.6; bat.add(blade);
    const handle=new THREE.Mesh(new THREE.CylinderGeometry(.105,.12,.95,16),new THREE.MeshStandardMaterial({color:0x000000,roughness:.92})); handle.position.y=1.28; bat.add(handle);
    for(let i=0;i<8;i++){const band=new THREE.Mesh(new THREE.TorusGeometry(.107,.018,5,18),seamMat);band.rotation.x=Math.PI/2;band.position.y=1.0+i*.09;bat.add(band);}
    let visible=false, raf=0, disposed=false, mode='ball', mouseX=0,mouseY=0, mx=0,my=0, scrollY=0, last=0;
    const sections=[...document.querySelectorAll('.shop-hero,.home-statement,.bat-help')];
    const activeSections=new Set();
    const obs=new IntersectionObserver(entries=>{entries.forEach(e=>e.isIntersecting?activeSections.add(e.target):activeSections.delete(e.target));visible=activeSections.size>0;if(visible)start();else cancelAnimationFrame(raf);}); sections.forEach(s=>obs.observe(s));
    const choose=()=>{const y=scrollY+innerHeight*.52;const statement=document.querySelector('.home-statement'), batSec=document.querySelector('.bat-help');
      if(batSec && y>=batSec.offsetTop && y<batSec.offsetTop+batSec.offsetHeight) mode='bat';
      else if(statement && y>=statement.offsetTop && y<statement.offsetTop+statement.offsetHeight) mode='macro'; else mode='ball';};
    const onScroll=()=>{scrollY=window.scrollY;choose();if(visible)start();};
    const onMove=e=>{mouseX=(e.clientX/innerWidth-.5)*.18;mouseY=(e.clientY/innerHeight-.5)*.12;};
    const tick=now=>{raf=0;if(disposed||!visible||document.hidden)return;const dt=Math.min(.05,(now-last)/1000||0);last=now;mx+=(mouseX-mx)*.035;my+=(mouseY-my)*.035;const t=now*.001;
      ball.visible=mode!=='bat';bat.visible=mode==='bat';
      const x=innerWidth<700?.35:1.2, y=innerWidth<700?-1.15:.03;
      ball.position.set(x+mx,y+my,0);ball.scale.setScalar(mode==='macro'?1.35:1);ball.rotation.y=t*.16+scrollY*.001+mx*2;ball.rotation.x=Math.sin(t*.3)*.08+my;
      bat.position.set(x+mx,y+my,0);bat.rotation.z=-.2+Math.sin(t*.35)*.025+mx;bat.rotation.y=-.18+my;
      renderer.render(scene,camera);if(dt>=0)raf=requestAnimationFrame(tick);
    };
    function start(){if(!raf&&!disposed&&!document.hidden)raf=requestAnimationFrame(tick);}
    const resize=()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight,false);start();};
    const vis=()=>{if(document.hidden)cancelAnimationFrame(raf);else start();};
    window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('pointermove',onMove,{passive:true});window.addEventListener('resize',resize);document.addEventListener('visibilitychange',vis);onScroll();
    return()=>{disposed=true;cancelAnimationFrame(raf);obs.disconnect();window.removeEventListener('scroll',onScroll);window.removeEventListener('pointermove',onMove);window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',vis);scene.traverse(o=>{o.geometry?.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose();});maps.color.dispose();maps.bump.dispose();renderer.dispose();renderer.domElement.remove();};
  },[]);
  return <div ref={host} className="ball-canvas"/>;
}

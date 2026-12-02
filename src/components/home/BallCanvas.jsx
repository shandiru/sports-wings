import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function makeMaps() {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 512;
  const ctx = canvas.getContext('2d'); ctx.fillStyle = '#ce964b'; ctx.fillRect(0, 0, 512, 512);
  let seed = 72; const rand = () => { seed = seed * 16807 % 2147483647; return seed / 2147483647; };
  for (let i=0;i<28000;i++) { const a = rand()*.075; ctx.fillStyle=`rgba(0,0,0,${a})`; ctx.fillRect(rand()*512,rand()*512,.5+rand()*1.1,.5+rand()*1.1); }
  const color = new THREE.CanvasTexture(canvas); color.colorSpace = THREE.SRGBColorSpace;
  const bump = new THREE.CanvasTexture(canvas);
  const woodCanvas=document.createElement('canvas');woodCanvas.width=woodCanvas.height=512;const wood=woodCanvas.getContext('2d');wood.fillStyle='#ce964b';wood.fillRect(0,0,512,512);
  for(let i=0;i<180;i++){const x=i*512/180;wood.strokeStyle=i%7===0?'rgba(0,0,0,.17)':'rgba(0,0,0,.07)';wood.lineWidth=i%11===0?1.4:.55;wood.beginPath();wood.moveTo(x,0);wood.bezierCurveTo(x+4,120,x-3,330,x+2,512);wood.stroke();}
  const willow=new THREE.CanvasTexture(woodCanvas);willow.colorSpace=THREE.SRGBColorSpace;
  const shadowCanvas=document.createElement('canvas');shadowCanvas.width=256;shadowCanvas.height=128;const shadowCtx=shadowCanvas.getContext('2d');const gradient=shadowCtx.createRadialGradient(128,64,3,128,64,64);gradient.addColorStop(0,'rgba(0,0,0,.32)');gradient.addColorStop(.62,'rgba(0,0,0,.12)');gradient.addColorStop(1,'rgba(0,0,0,0)');shadowCtx.fillStyle=gradient;shadowCtx.fillRect(0,0,256,128);const contactShadow=new THREE.CanvasTexture(shadowCanvas);
  return { color, bump, willow, contactShadow };
}

export default function BallCanvas({ onReady }) {
  const host = useRef(null);
  useEffect(() => {
    const root = host.current; let renderer;
    try { renderer = new THREE.WebGLRenderer({ alpha:true, antialias:false, powerPreference:'low-power' }); }
    catch { return undefined; }
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5)); renderer.outputColorSpace=THREE.SRGBColorSpace; root.appendChild(renderer.domElement);
    const bounds=root.getBoundingClientRect(), width=bounds.width||innerWidth, height=bounds.height||innerHeight;
    const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(34,width/height,.1,40); camera.position.z=7;
    scene.add(new THREE.AmbientLight(0xfedd6c,.62));
    scene.add(new THREE.HemisphereLight(0xfedd6c,0xce964b,.92));
    const key=new THREE.DirectionalLight(0xce964b,2.2); key.position.set(-3,4,5); scene.add(key);
    const fill=new THREE.DirectionalLight(0xfedd6c,.72);fill.position.set(0,-3,5);scene.add(fill);
    const rim=new THREE.PointLight(0xfedd6c,7.5,12); rim.position.set(3,1.5,-2); scene.add(rim);
    const maps=makeMaps(), mat=new THREE.MeshStandardMaterial({map:maps.color,bumpMap:maps.bump,roughnessMap:maps.bump,roughness:.86,bumpScale:.012});
    const ball=new THREE.Group(); scene.add(ball);
    const sphere=new THREE.Mesh(new THREE.SphereGeometry(1.16,64,48),mat); ball.add(sphere);
    const points=[]; for(let i=0;i<=140;i++){const t=i/140*Math.PI*2,lat=.22*Math.sin(t*2);points.push(new THREE.Vector3(1.174*Math.cos(lat)*Math.cos(t),1.174*Math.sin(lat),1.174*Math.cos(lat)*Math.sin(t)));}
    const path=new THREE.CatmullRomCurve3(points), seamMat=new THREE.MeshStandardMaterial({color:0xfedd6c,roughness:.58});
    const seamShadow=new THREE.Mesh(new THREE.TubeGeometry(path,180,.018,8,false),new THREE.MeshStandardMaterial({color:0x000000,roughness:.92,transparent:true,opacity:.22,depthWrite:false})); seamShadow.scale.setScalar(.992); ball.add(seamShadow);
    ball.add(new THREE.Mesh(new THREE.TubeGeometry(path,180,.019,8,false),seamMat));
    const stitchMat=new THREE.MeshStandardMaterial({color:0xfedd6c,roughness:.62});
    for(let i=0;i<52;i++){const p=path.getPointAt(i/52),t=path.getTangentAt(i/52),s=new THREE.Mesh(new THREE.BoxGeometry(.014,.048,.018),stitchMat);s.position.copy(p).multiplyScalar(1.017);s.quaternion.setFromUnitVectors(new THREE.Vector3(1,0,0),t);ball.add(s);}
    const shadow=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.65),new THREE.MeshBasicMaterial({map:maps.contactShadow,transparent:true,depthWrite:false,opacity:.5}));shadow.position.set(0,-1.35,-1.9);ball.add(shadow);
    // Simplified willow bat, built from palette materials and a procedural grain map.
    const bat=new THREE.Group(); bat.visible=false; scene.add(bat);
    const bladeShape=new THREE.Shape();bladeShape.moveTo(-.31,-2);bladeShape.lineTo(.31,-2);bladeShape.quadraticCurveTo(.28,-.9,.25,.28);bladeShape.quadraticCurveTo(.24,.58,.15,.74);bladeShape.lineTo(-.15,.74);bladeShape.quadraticCurveTo(-.24,.58,-.25,.28);bladeShape.quadraticCurveTo(-.28,-.9,-.31,-2);
    const bladeGeometry=new THREE.ExtrudeGeometry(bladeShape,{depth:.22,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.025,bevelThickness:.025});
    const blade=new THREE.Mesh(bladeGeometry,new THREE.MeshStandardMaterial({map:maps.willow,roughnessMap:maps.bump,roughness:.75,bumpMap:maps.willow,bumpScale:.018}));blade.position.z=-.11;bat.add(blade);
    const spine=new THREE.Mesh(new THREE.BoxGeometry(.09,2.25,.045),new THREE.MeshStandardMaterial({color:0xce964b,roughness:.72}));spine.position.set(0,-.58,.13);bat.add(spine);
    const handle=new THREE.Mesh(new THREE.CylinderGeometry(.105,.12,.95,16),new THREE.MeshStandardMaterial({color:0x000000,roughness:.92})); handle.position.y=1.28; bat.add(handle);
    for(let i=0;i<8;i++){const band=new THREE.Mesh(new THREE.TorusGeometry(.107,.018,5,18),seamMat);band.rotation.x=Math.PI/2;band.position.y=1.0+i*.09;bat.add(band);}
    onReady?.();
    let visible=false, raf=0, disposed=false, mode='ball', activeSection=null, mouseX=0,mouseY=0, mx=0,my=0, scrollY=0, last=0;
    const sceneRoot=root.parentElement;
    const choose=()=>{const scene=sceneRoot.dataset.scene;visible=scene!=='off';mode=scene==='bat'?'bat':scene==='statement'?'macro':'ball';activeSection=scene==='bat'?document.querySelector('.bat-help'):scene==='statement'?document.querySelector('.home-statement'):scene==='hero'?document.querySelector('.shop-hero'):null;if(visible)start();else cancelAnimationFrame(raf);};
    const onScroll=()=>{scrollY=window.scrollY;choose();};
    const onMove=e=>{mouseX=(e.clientX/innerWidth-.5)*.18;mouseY=(e.clientY/innerHeight-.5)*.12;};
    const tick=now=>{raf=0;if(disposed||!visible||document.hidden)return;const dt=Math.min(.05,(now-last)/1000||0);last=now;mx+=(mouseX-mx)*.035;my+=(mouseY-my)*.035;const t=now*.001;
      ball.visible=mode!=='bat';bat.visible=mode==='bat';
      const mobile=innerWidth<700, progress=activeSection?THREE.MathUtils.clamp((innerHeight*.52-activeSection.getBoundingClientRect().top)/Math.max(1,activeSection.offsetHeight),0,1):0;
      const baseX=mobile?.4:1.6, baseY=mobile?-1.15:.03, baseScale=mobile?.55:.78;
      const heroLift=mode==='ball'?progress*(mobile?.65:.55):0;
      const macroX=mode==='macro'?progress*(mobile?.45:1.35):0;
      ball.position.set(baseX+macroX+mx,baseY+heroLift+my,0);ball.scale.setScalar(baseScale*(mode==='macro'?1+progress*(mobile?.28:.62):1));ball.rotation.y=t*.16+scrollY*.001+mx*2;ball.rotation.x=Math.sin(t*.3)*.08+my;
      bat.position.set(baseX+mx, (mobile?-.45:0)+my,0);bat.scale.setScalar(baseScale*(mobile?1.08:1));bat.rotation.z=-.2+Math.sin(t*.35)*.025+mx+progress*.12;bat.rotation.y=-.18+my;
      renderer.render(scene,camera);if(dt>=0)raf=requestAnimationFrame(tick);
    };
    function start(){if(!raf&&!disposed&&!document.hidden)raf=requestAnimationFrame(tick);}
    const resize=()=>{const rect=root.getBoundingClientRect(),w=Math.max(1,rect.width||innerWidth),h=Math.max(1,rect.height||innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();start();};
    const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(root);
    const vis=()=>{if(document.hidden)cancelAnimationFrame(raf);else start();};
    window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('pointermove',onMove,{passive:true});window.addEventListener('resize',resize);window.addEventListener('orientationchange',resize);window.visualViewport?.addEventListener('resize',resize);document.addEventListener('visibilitychange',vis);onScroll();resize();
    return()=>{disposed=true;cancelAnimationFrame(raf);resizeObserver.disconnect();window.removeEventListener('scroll',onScroll);window.removeEventListener('pointermove',onMove);window.removeEventListener('resize',resize);window.removeEventListener('orientationchange',resize);window.visualViewport?.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',vis);scene.traverse(o=>{o.geometry?.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose();});maps.color.dispose();maps.bump.dispose();maps.willow.dispose();maps.contactShadow.dispose();renderer.dispose();renderer.domElement.remove();};
  },[]);
  return <div ref={host} className="ball-canvas"/>;
}

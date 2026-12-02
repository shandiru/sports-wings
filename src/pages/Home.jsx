import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { categories } from '../data/categories.js';
import { batGuide, site } from '../data/site.js';
import { initAnimations } from '../animations.js';
import BallScene from '../components/home/BallScene.jsx';

const photo = (name) => `/images/${name}-800.webp`;

export default function Home() {
  const page = useRef(null), rail = useRef(null), drag = useRef(null), suppressRailClick = useRef(false);
  const [railState, setRailState] = useState({ start: true, end: false, progress: 0 });
  useEffect(() => {
    const cleanup = initAnimations(page.current);
    window.addEventListener('scroll', updateRail, { passive: true });
    updateRail();
    return () => { cleanup(); window.removeEventListener('scroll', updateRail); };
  }, []);
  const updateRail = () => {
    const el = rail.current;
    if (el) {
      const trigger=ScrollTrigger.getById('cricket-rail');
      const progress=trigger&&innerWidth>=1024?trigger.progress:el.scrollWidth>el.clientWidth?el.scrollLeft/(el.scrollWidth-el.clientWidth):0;
      setRailState({ start:progress<=.005, end:progress>=.995, progress });
    }
  };
  const moveRail = (dir) => {
    const trigger = ScrollTrigger.getById('cricket-rail');
    if (trigger && innerWidth >= 1024) { const progress=Math.max(0,Math.min(1,trigger.progress+dir*.38)); window.scrollTo({ top: trigger.start+progress*(trigger.end-trigger.start), behavior:'smooth' }); }
    else rail.current?.scrollBy({ left: dir * (rail.current.clientWidth * .78), behavior: 'smooth' });
  };
  const moveRailBy = (amount) => {
    const trigger = ScrollTrigger.getById('cricket-rail');
    if (trigger && innerWidth >= 1024) { const distance=Math.max(1,rail.current.scrollWidth-rail.current.clientWidth);const progress=Math.max(0,Math.min(1,trigger.progress+amount/distance));window.scrollTo(0,trigger.start+progress*(trigger.end-trigger.start)); }
    else rail.current?.scrollBy({ left: amount, behavior: 'auto' });
  };
  const handleRailKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); moveRail(e.key === 'ArrowRight' ? 1 : -1); }
  };
  const handleRailWheel = (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && rail.current) { e.preventDefault(); moveRailBy(e.deltaY); } };
  const startDrag = (e) => { if (e.pointerType === 'mouse' && e.button === 0) { const trigger=ScrollTrigger.getById('cricket-rail');drag.current = { x:e.clientX, position:trigger&&innerWidth>=1024?trigger.progress:rail.current.scrollLeft, pinned:Boolean(trigger&&innerWidth>=1024), moved:false }; e.currentTarget.setPointerCapture(e.pointerId); } };
  const moveDrag = (e) => { if (!drag.current) return; const dx=e.clientX-drag.current.x; if(Math.abs(dx)>4)drag.current.moved=true; if(drag.current.pinned){const distance=Math.max(1,rail.current.scrollWidth-rail.current.clientWidth),trigger=ScrollTrigger.getById('cricket-rail');if(trigger)window.scrollTo(0,trigger.start+Math.max(0,Math.min(1,drag.current.position-dx/distance))*(trigger.end-trigger.start));} else rail.current.scrollLeft=drag.current.position-dx; };
  return <main id="main-content" className="shop-home" ref={page}>
    <BallScene />
    <section className="shop-hero home-section" aria-labelledby="home-title"><div className="home-wrap">
      <div className="hero-grid"><div className="hero-words"><p className="home-kicker"><span>SPORTS WINGS</span><span>COLOMBO · SRI LANKA</span></p><h1 id="home-title" aria-label="Pick up and play."><span className="hero-line" aria-hidden="true"><span>Pick up</span></span><span className="hero-line" aria-hidden="true"><span><em>and play.</em></span></span></h1><p className="hero-lede">The right gear makes every session feel better. Find your sport, get fitted, and get out there.</p><div className="home-actions"><Link className="home-button" to="/shop">Shop the collection <span aria-hidden="true">↗</span></Link><a className="home-text-link" href={site.mapUrl} target="_blank" rel="noreferrer">Find us in Colombo</a></div></div>
        <div className="hero-stage" aria-hidden="true"><div className="hero-photo"><img className="editorial-photo" src={photo('cricket')} alt="" fetchPriority="high"/></div><div className="scene-frame"/><p className="hero-index">01 / 01<br/>READY WHEN YOU ARE</p></div>
      </div><div className="hero-foot"><span>BUILT FOR THE NEXT BALL</span><a href="#sports" onClick={e=>{e.preventDefault();document.getElementById('sports')?.scrollIntoView({behavior:'smooth'});}}>Explore the range <span aria-hidden="true">↓</span></a></div>
    </div></section>
    <section className="home-statement home-section" aria-labelledby="statement-title"><div className="home-wrap statement-grid"><p className="home-kicker">GOOD GEAR. GOOD GAME.</p><h2 id="statement-title">Choose it well.<br/><span>Play it hard.</span></h2><p>From the first net session to match day, the details matter. We’ll help you find equipment that feels right in your hands.</p></div><div className="crease-line" aria-hidden="true"/></section>
    <section className="home-section" id="sports"><div className="home-wrap"><div className="home-heading"><div><p className="home-kicker">FIND YOUR GAME</p><h2>Made for<br/>your sport.</h2></div><p>Seven ways to get moving. Start with what you love.</p></div>
      <div className="sport-layout">{categories.map((c,i)=><Link key={c.id} className={`sport-tile sport-${c.id}`} to={c.href || `/category/${c.id}`}><div className="sport-art"><img className="editorial-photo" src={photo(c.id==='team-kits'?'kits':c.id==='apparel'?'kits':c.id==='cricket'?'cricket':c.id)} alt="" loading="lazy"/></div><div className="tile-top"><span>0{i+1} / 07</span><span aria-hidden="true">↗</span></div><div className="sport-copy"><h3>{c.name}</h3><p>{c.blurb}</p></div></Link>)}</div>
    </div></section>
    <section className="home-section cricket-shelf"><div className="home-wrap"><div className="home-heading"><div><p className="home-kicker">THE CRICKET SHELF</p><h2>Pick your<br/>weapon.</h2></div><Link className="home-text-link" to="/category/cricket">Shop all cricket gear ↗</Link></div>
      <div className="rail-controls"><span>01 — 04 / CRICKET ESSENTIALS</span><div><button type="button" aria-label="Scroll cricket categories left" disabled={railState.start} onClick={()=>moveRail(-1)}>←</button><button type="button" aria-label="Scroll cricket categories right" disabled={railState.end} onClick={()=>moveRail(1)}>→</button></div></div>
      <div className="gear-progress" aria-hidden="true"><span style={{ transform: `scaleX(${Math.max(.08,railState.progress)})` }}/></div>
      <div className="gear-rail" ref={rail} tabIndex="0" aria-label="Cricket equipment categories" onScroll={updateRail} onKeyDown={handleRailKey} onWheel={handleRailWheel} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={()=>{suppressRailClick.current=Boolean(drag.current?.moved);drag.current=null;}} onPointerCancel={()=>{drag.current=null;}} onClickCapture={e=>{if(suppressRailClick.current){e.preventDefault();suppressRailClick.current=false;}}}>{['bat','pads','helmet','ball'].map((n,i)=><Link className="gear-item" key={n} to="/category/cricket"><div className="gear-image"><img className="editorial-photo" src={photo(n)} alt={`${n} cricket equipment`} loading="lazy"/></div><div className="gear-caption"><span>0{i+1}</span><h3>{({bat:'Bats',pads:'Pads & gloves',helmet:'Helmets',ball:'Cricket balls'})[n]}</h3><span aria-hidden="true">↗</span></div></Link>)}</div>
      <p className="rail-note">Swipe, scroll, or use the arrows to explore.</p>
    </div></section>
    <section className="bat-help home-section"><div className="home-wrap bat-help-grid"><div><p className="home-kicker">A BETTER PICK-UP</p><h2>Weight is only<br/>half the story.</h2><p>Willow, balance and handle shape all change how a bat moves. A few things to check before you choose.</p><Link to="/category/cricket" className="home-text-link">Read the bat guide ↗</Link></div><div className="bat-guide-list">{batGuide.map((item,i)=><article key={item.title}><span>0{i+1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></div></section>
    <section className="home-kits home-section"><div className="kits-background"><img className="editorial-photo" src={photo('kits')} alt="" loading="lazy"/></div><div className="home-wrap kits-grid"><div><p className="home-kicker">FOR CLUBS & SCHOOLS</p><h2>Wear your<br/>colours.</h2><p>Team kits made to order, with room for your colours, crest and squad. Tell us what you need and we’ll help with the next steps.</p><Link className="home-button" to="/team-kits">Explore team kits ↗</Link></div><div className="kit-sheet"><div className="sheet-title"><span>TEAM ORDER</span><span>01 / CUSTOM</span></div><h3>Your team. Your kit.</h3><ol><li><span>01</span> Choose your colours</li><li><span>02</span> Add crest and squad details</li><li><span>03</span> Get in touch to discuss your order</li></ol><Link to="/team-kits">Start a team enquiry ↗</Link></div></div></section>
    <section className="home-visit home-section"><div className="home-wrap"><div className="visit-grid"><div><p className="home-kicker">COME BY</p><h2>See you<br/>at the shop.</h2></div><div className="visit-details"><p>Find Sports Wings in Colombo. Drop in to explore the range and get help choosing your gear.</p><p className="visit-note">Colombo, Sri Lanka</p><a className="home-button" href={site.mapUrl} target="_blank" rel="noreferrer">Get directions ↗</a></div></div><div className="visit-tail"><span>SPORTS WINGS</span><span>GOOD GEAR. GOOD GAME.</span></div></div></section>
    <nav className="mobile-actions" aria-label="Quick links"><Link to="/shop">Shop gear</Link><a href={site.mapUrl} target="_blank" rel="noreferrer">Directions</a></nav>
  </main>;
}

import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/categories.js';
import ProductVisual from '../components/ui/ProductVisual.jsx';
import usePageTitle from '../lib/usePageTitle.js';
import { initAnimations } from '../animations.js';

const highlights = [['bat', 'Bats'], ['pads', 'Pads'], ['helmet', 'Helmets'], ['ball', 'Balls']];

export default function Home() {
  usePageTitle('');
  const root = useRef(null);
  useEffect(() => initAnimations(root.current), []);
  return <main ref={root} id="main-content" className="match-night">
    <div className="seam-track" aria-hidden="true"><svg viewBox="0 0 100 2000" preserveAspectRatio="none"><path d="M70 0 C5 180 95 290 35 480 S95 740 40 960 S90 1200 35 1450 S80 1800 50 2000" /></svg></div>
    <section className="stadium-hero scene" id="top">
      <div className="hero-beams" aria-hidden="true" />
      <div className="hero-copy"><p className="scene-label">Colombo, Sri Lanka <span> / </span> Sports Wings</p><h1 aria-label="Gear that plays like you mean it."><span className="hero-line">GEAR THAT</span><span className="hero-line">PLAYS LIKE</span><span className="hero-line accent-text">YOU MEAN IT.</span></h1><p className="hero-description">Hand-picked cricket gear, sports essentials and team kits. For the moments that matter on the field.</p><div className="scene-actions"><Link className="scene-button" to="/shop">Shop gear <span>↗</span></Link><Link className="scene-link" to="/contact">Visit the store <span>↗</span></Link></div></div>
      <div className="hero-art" aria-hidden="true"><div className="hero-orbit"/><svg className="hero-ball" viewBox="0 0 300 300"><defs><radialGradient id="ballGradient" cx="30%" cy="24%"><stop stopColor="#ef665d"/><stop offset=".48" stopColor="#a01e1e"/><stop offset="1" stopColor="#390909"/></radialGradient></defs><circle cx="150" cy="150" r="125" fill="url(#ballGradient)"/><path d="M96 36 C155 104 155 196 96 264 M112 30 C171 104 171 196 112 270" fill="none" stroke="#f5d6c2" strokeWidth="3" strokeDasharray="3 7"/><circle cx="150" cy="150" r="124" fill="none" stroke="#fff" strokeOpacity=".2"/></svg><span className="hero-art-label">THE GAME<br/>STARTS HERE <b>01 / 07</b></span></div>
      <div className="hero-bottom"><span>Made for the way you play</span><span>Scroll to explore ↓</span></div>
    </section>
    <section className="statement scene"><p className="scene-label">The Sports Wings approach / 01</p><h2 className="statement-text">Good gear. <em>Great game.</em><br/>Find what moves you.</h2><span className="statement-index">01 — 07</span></section>
    <section className="categories-scene scene" id="categories"><div className="section-top"><div><p className="scene-label">Find your game / 02</p><h2>Every sport has<br/><em>its moment.</em></h2></div><p>From the crease to the court, find the gear for your game.</p></div><div className="category-mosaic">{categories.map((c,i)=><Link className={'category-tile tile-' + c.id} key={c.id} to={c.href ?? '/category/' + c.id}><ProductVisual type={c.visual} /><div className="tile-shade"/><div className="tile-copy"><span>0{i+1} / {c.blurb}</span><h3>{c.name}</h3></div><span className="tile-arrow" aria-hidden="true">↗</span></Link>)}</div></section>
    <section className="highlights-scene scene"><div className="section-top"><div><p className="scene-label">The cricket edit / 03</p><h2>Own the <em>crease.</em></h2></div><p>Explore the essentials for your next innings.</p></div><div className="highlight-rail">{highlights.map(([type,name],i)=><Link to="/category/cricket" className="highlight-card" key={type}><span className="highlight-number">0{i+1} / CRICKET</span><ProductVisual type={type}/><div><h3>{name}</h3><p>Explore cricket gear</p></div><span className="highlight-arrow">↗</span></Link>)}</div><p className="rail-hint">Swipe to explore →</p></section>
    <section className="story-scene scene"><div className="story-art"><span>SW<br/><i>✳</i></span><small>COLOMBO<br/>SRI LANKA</small></div><div className="story-copy"><p className="scene-label">For the love of the game / 04</p><h2>Built around<br/><em>your game.</em></h2><p>Cricket bats, pads, helmets and balls. Football, badminton, fitness, footwear and more. Whatever you play, start here.</p><Link className="scene-link" to="/shop">Explore the shop <span>↗</span></Link></div></section>
    <section className="kits-scene scene"><div className="kits-marquee" aria-hidden="true"><span>ONE TEAM / ONE GAME / ONE TEAM / ONE GAME / </span><span>ONE TEAM / ONE GAME / ONE TEAM / ONE GAME / </span></div><div className="kits-content"><div><p className="scene-label">Clubs & schools / 05</p><h2>Look like<br/><em>a team.</em></h2><p>Made-to-order team kits for clubs and schools. Tell us your colours and what your team needs.</p><Link className="scene-button" to="/team-kits">Explore team kits <span>↗</span></Link></div><div className="kit-visual"><ProductVisual type="jersey"/><span>YOUR TEAM<br/>YOUR COLOURS</span></div></div></section>
    <section className="visit-scene scene"><p className="scene-label">Find us / 06</p><h2>Come closer<br/><em>to the game.</em></h2><div className="visit-bottom"><p>Sports Wings Private Limited<br/>Colombo, Sri Lanka</p><div><p>Store details are being confirmed.</p><Link className="scene-button" to="/contact">Visit & contact <span>↗</span></Link></div></div></section>
  </main>;
}

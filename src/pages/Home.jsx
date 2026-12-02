import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/categories.js';
import ProductVisual from '../components/ui/ProductVisual.jsx';
import usePageTitle from '../lib/usePageTitle.js';
import { initAnimations } from '../animations.js';

const gear = [['bat', 'Cricket bats'], ['pads', 'Batting pads'], ['helmet', 'Helmets'], ['ball', 'Cricket balls']];
const photos = { cricket: 'cricket', football: 'football', badminton: 'badminton', fitness: 'fitness', footwear: 'footwear', apparel: 'kits', 'team-kits': 'kits' };
const base = import.meta.env.BASE_URL + 'images/';
function Photo({ name, alt, priority = false }) {
  return <img className="editorial-photo" src={base + name + '-800.webp'} srcSet={base + name + '-800.webp 800w, ' + base + name + '-1920.webp 1920w'} sizes="(max-width: 767px) 100vw, 50vw" alt={alt} width="1920" height="1280" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />;
}

export default function Home() {
  usePageTitle('');
  const root = useRef(null);
  useEffect(() => initAnimations(root.current), []);
  return <main ref={root} id="main-content" className="shop-home">
    <section className="shop-hero">
      <div className="home-wrap hero-grid">
        <div className="hero-words"><p className="home-kicker">SPORTS WINGS · COLOMBO</p><h1>Find your<br/><span>game.</span></h1><p className="hero-lede">Cricket gear, sports essentials and team kits for the players who show up.</p><div className="home-actions"><Link className="home-button" to="/shop">Browse gear</Link><Link className="home-text-link" to="/contact">Visit the store</Link></div></div>
        <div className="hero-photo"><Photo name="bat" alt="Cricket bat photographed against a dark background" priority /></div>
      </div>
      <div className="hero-foot home-wrap"><span>For school, club and every game in between.</span><span>Explore below ↓</span></div>
    </section>
    <section className="home-statement"><div className="home-wrap"><p>Good gear makes room for a better game.</p></div></section>
    <section className="home-categories home-section"><div className="home-wrap"><div className="home-heading"><div><p className="home-kicker">FIND YOUR SPORT</p><h2>What do<br/>you play?</h2></div><p>From the crease to the court, find the gear for your game.</p></div><div className="sport-layout">{categories.map((c) => <Link key={c.id} to={c.href ?? '/category/' + c.id} className={'sport-tile sport-' + c.id}><div className="sport-art"><Photo name={photos[c.id]} alt={c.name + ' equipment'} /></div><div className="sport-copy"><h3>{c.name}</h3><p>{c.blurb}</p></div><span className="sport-mark" aria-hidden="true">↗</span></Link>)}</div></div></section>
    <section className="home-gear home-section"><div className="home-wrap"><div className="home-heading"><div><p className="home-kicker">THE CRICKET SHELF</p><h2>Ready for<br/>the crease.</h2></div><Link className="home-text-link" to="/category/cricket">Explore cricket gear</Link></div><div className="gear-rail">{gear.map(([type, name]) => <Link className="gear-item" key={type} to="/category/cricket"><div className="gear-image"><Photo name={type} alt={name} /></div><div className="gear-caption"><h3>{name}</h3><span aria-hidden="true">↗</span></div></Link>)}</div><p className="rail-note">Swipe to explore</p></div></section>
    <section className="bat-help home-section"><div className="home-wrap bat-help-grid"><div><h2>Choosing a bat?</h2><p>Start with the player's height and a bat they can lift and swing comfortably. Size and pick-up both matter.</p><Link className="home-text-link" to="/category/cricket">Explore cricket gear</Link></div><Photo name="cricket" alt="Cricket bat and ball on a field" /></div></section>
    <section className="home-kits home-section"><div className="kits-background"><Photo name="kits" alt="" /></div><div className="home-wrap kits-grid"><div><p className="home-kicker">CLUBS & SCHOOLS</p><h2>One team.<br/>Your colours.</h2><p>Planning kits for your school or club? Tell us what your team needs and ask for a quote.</p><Link className="home-button" to="/team-kits">Enquire about kits</Link></div><div className="kit-sheet"><div className="sheet-title"><span>TEAM KIT ENQUIRY</span><span>SPORTS WINGS</span></div><h3>What to send us</h3><ol><li><span>01</span> Your team or school name</li><li><span>02</span> Colours and crest</li><li><span>03</span> Sizes and quantity</li><li><span>04</span> Your deadline</li></ol><p>We’ll use these details to discuss your order.</p></div></div></section>
    <section className="home-visit home-section"><div className="home-wrap visit-grid"><div><p className="home-kicker">SPORTS WINGS, COLOMBO</p><h2>Come find<br/>your fit.</h2></div><div className="visit-details"><p>Sports Wings Private Limited<br/>Colombo, Sri Lanka</p><p className="visit-note">The store address, opening hours and contact numbers are being confirmed.</p><Link className="home-button" to="/contact">Contact details</Link></div></div></section>
  </main>;
}

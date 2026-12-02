import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowRight, MoveUpRight } from 'lucide-react';
import { categories } from '../data/categories.js';
import usePageTitle from '../lib/usePageTitle.js';
import { initAnimations } from '../animations.js';
import BallScene from '../components/home/BallScene.jsx';

const gear = [['bat', 'The bat rack'], ['pads', 'Pads & gloves'], ['helmet', 'Helmets'], ['ball', 'Match balls']];
const photos = { cricket: 'cricket', football: 'football', badminton: 'badminton', fitness: 'fitness', footwear: 'footwear', apparel: 'kits', 'team-kits': 'kits' };
const base = import.meta.env.BASE_URL + 'images/';
function Photo({ name, alt, priority = false }) {
  return <img className="editorial-photo" src={base + name + '-800.webp'} srcSet={`${base}${name}-800.webp 800w, ${base}${name}-1920.webp 1920w`} sizes="(max-width: 767px) 100vw, 50vw" alt={alt} width="1920" height="1280" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />;
}

export default function Home() {
  usePageTitle('');
  const root = useRef(null);
  useEffect(() => initAnimations(root.current), []);
  return <main ref={root} id="main-content" className="shop-home">
    <section className="shop-hero" aria-labelledby="hero-title">
      <div className="home-wrap hero-grid">
        <div className="hero-words"><p className="home-kicker"><span>01 / COLOMBO</span><span>SPORTS WINGS · PRIVATE LIMITED</span></p><h1 id="hero-title">Pick up<br/>and <em>play.</em></h1><p className="hero-lede">A good bat should feel right before it ever meets the ball. Come by for cricket gear, court kit and the rest of your game.</p><div className="home-actions"><Link className="home-button" to="/category/cricket">Find your cricket gear <ArrowRight size={17}/></Link><Link className="home-text-link" to="/contact">Talk to the shop</Link></div></div>
        <div className="hero-stage"><div className="hero-photo"><Photo name="bat" alt="Cricket bat ready for the crease" priority /></div><div className="scene-frame"><BallScene /></div><span className="hero-index">SW / 01<br/>THE CREASE</span></div>
      </div>
      <div className="hero-foot home-wrap"><span>GEAR FOR SCHOOL, CLUB & EVERY GAME BETWEEN</span><a href="#the-shelf">Scroll the shelf <ArrowDownRight size={15}/></a></div>
    </section>
    <section className="home-statement" aria-label="Our approach"><div className="home-wrap statement-grid"><p className="home-kicker">THE SPORTS WINGS APPROACH</p><h2>Choose it well.<br/><span>Play it hard.</span></h2><p>Start with what fits your game. We have cricket, football, badminton, fitness gear, footwear and kits for teams.</p></div><div className="crease-line" aria-hidden="true"/></section>
    <section id="the-shelf" className="home-categories home-section"><div className="home-wrap"><div className="home-heading"><div><p className="home-kicker">02 / THE SHELF</p><h2>What do<br/>you play?</h2></div><p>From the crease to the court. Choose your sport and see what’s in the shop.</p></div><div className="sport-layout">{categories.map((c, i) => <Link key={c.id} to={c.href ?? '/category/' + c.id} className={`sport-tile sport-${c.id}`}><div className="sport-art"><Photo name={photos[c.id]} alt={`${c.name} gear`} /></div><div className="tile-top"><span>0{i + 1} / CATEGORY</span><MoveUpRight size={17}/></div><div className="sport-copy"><h3>{c.name}</h3><p>{c.blurb}</p></div></Link>)}</div></div></section>
    <section className="home-gear home-section"><div className="home-wrap"><div className="home-heading"><div><p className="home-kicker">03 / THE CRICKET SHELF</p><h2>Set for<br/>the crease.</h2></div><Link className="home-text-link" to="/category/cricket">All cricket gear <ArrowRight size={16}/></Link></div><div className="gear-rail">{gear.map(([type, title], i) => <Link className="gear-item" key={type} to="/category/cricket"><div className="gear-image"><Photo name={type} alt={title} /></div><div className="gear-caption"><span>0{i + 1}</span><h3>{title}</h3><ArrowRight size={17}/></div></Link>)}</div><p className="rail-note">Swipe to see the cricket shelf <span>→</span></p></div></section>
    <section className="bat-help home-section"><div className="home-wrap bat-help-grid"><div><p className="home-kicker">A NOTE ON PICK-UP</p><h2>Weight is only<br/>half the story.</h2><p>Look for a bat you can lift and swing without your top hand dropping. Size, weight and pick-up all matter.</p><Link className="home-text-link" to="/category/cricket">Browse the bat rack <ArrowRight size={16}/></Link></div><Photo name="cricket" alt="Cricket equipment set beside the pitch" /></div></section>
    <section className="home-kits home-section"><div className="kits-background"><Photo name="kits" alt="" /></div><div className="home-wrap kits-grid"><div><p className="home-kicker">04 / CLUBS & SCHOOLS</p><h2>Take the field<br/>together.</h2><p>Ordering for a school or club? Send your team name, colours, crest, sizes, quantity and deadline. We’ll talk through the kit.</p><Link className="home-button" to="/team-kits">Plan a team kit <ArrowRight size={17}/></Link></div><div className="kit-sheet"><div className="sheet-title"><span>TEAM KIT ENQUIRY</span><span>SPORTS WINGS / COLOMBO</span></div><h3>Bring us the details.</h3><ol><li><span>01</span> Team or school name</li><li><span>02</span> Colours and crest</li><li><span>03</span> Sizes and quantity</li><li><span>04</span> Your deadline</li></ol><Link to="/team-kits">Start an enquiry <ArrowRight size={16}/></Link></div></div></section>
    <section className="home-visit home-section"><div className="home-wrap visit-grid"><div><p className="home-kicker">05 / YOUR NEXT STOP</p><h2>See you<br/>at the shop.</h2></div><div className="visit-details"><p>Sports Wings Private Limited<br/>Colombo, Sri Lanka</p><p className="visit-note">Get in touch for store directions and product enquiries.</p><Link className="home-button" to="/contact">Contact the shop <ArrowRight size={17}/></Link></div></div><div className="home-wrap visit-tail"><span>SPORTS WINGS / COLOMBO</span><span>GEAR FOR THE NEXT INNINGS</span></div></section>
    <nav className="mobile-actions" aria-label="Quick actions"><Link to="/shop">Browse gear</Link><Link to="/team-kits">Team kit enquiry</Link></nav>
  </main>;
}

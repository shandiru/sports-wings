import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import usePageTitle from '../lib/usePageTitle.js';
import { site } from '../data/site.js';
import Container from '../components/ui/Container.jsx';

export default function Contact() {
  usePageTitle('Contact');
  return <main id="main-content" className="min-h-[70vh] bg-black pb-32 pt-44"><Container className="grid gap-12 lg:grid-cols-12">
    <div className="lg:col-span-7"><p className="eyebrow">SPORTS WINGS / COLOMBO</p><h1 className="h-section mt-5 text-white">Come see what<br/>fits your game.</h1><p className="prose-line mt-7 text-ash-light">Sports Wings Private Limited is a Colombo sports shop for cricket, football, badminton, fitness, footwear and team kits.</p><div className="mt-9 flex flex-wrap gap-5"><a className="btn-gold" href={site.mapUrl} target="_blank" rel="noreferrer"><MapPin size={17}/>Find Sports Wings in Colombo</a><Link className="btn-text" to="/shop">Browse the gear <ArrowRight size={17}/></Link></div></div>
    <aside className="lg:col-span-5 lg:self-end"><div className="border-t border-gold pt-5"><p className="font-brand text-gold-light">{site.name}</p><address className="mt-3 not-italic text-ash-light">{site.address.join(', ')}</address><p className="mt-5 text-sm text-ash">Use the map search to check the store location before setting out.</p></div></aside>
  </Container></main>;
}

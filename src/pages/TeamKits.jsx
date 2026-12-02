import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import usePageTitle from '../lib/usePageTitle.js';
import Container from '../components/ui/Container.jsx';

export default function TeamKits() {
  usePageTitle('Team kits');
  return <main id="main-content" className="min-h-[70vh] bg-black pb-32 pt-44"><Container className="grid gap-12 lg:grid-cols-12">
    <div className="lg:col-span-7"><p className="eyebrow">FOR CLUBS & SCHOOLS</p><h1 className="h-section mt-5 text-white">Kits that take<br/>the field together.</h1><p className="prose-line mt-7 text-ash-light">Tell us the team or school name, colours, crest, sizes, quantity and deadline. We’ll discuss what your side needs.</p><Link className="btn-gold mt-8" to="/contact">Ask about team kits <ArrowRight size={17}/></Link></div>
    <aside className="lg:col-span-5 lg:self-end"><div className="border-t border-gold pt-5"><p className="font-brand text-gold-light">Before you enquire</p><ol className="mt-5 space-y-3 text-ash-light"><li><span className="mr-4 text-gold">01</span>Team or school name</li><li><span className="mr-4 text-gold">02</span>Colours and crest</li><li><span className="mr-4 text-gold">03</span>Sizes and quantity</li><li><span className="mr-4 text-gold">04</span>Deadline</li></ol><p className="mt-5 text-sm text-ash">We’ll help work through the details with you.</p></div></aside>
  </Container></main>;
}

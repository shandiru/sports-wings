// Footer: emblem, link columns, newsletter, social links.
import { Link } from 'react-router-dom';
import { footerColumns } from '../../data/navigation.js';
import { site } from '../../data/site.js';
import Logo from '../brand/Logo.jsx';
import Container from '../ui/Container.jsx';

export default function Footer() {
  return (
    <footer className="border-t border-ash-dark bg-black-soft py-20">
      <Container className="grid gap-14 md:grid-cols-12">
        <div className="md:col-span-3"><Logo variant="emblem" className="w-40" /></div>
        {footerColumns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="md:col-span-2">
            <h2 className="mb-4 text-base font-semibold text-white">{col.title}</h2>
            <ul className="space-y-1">{col.links.map((l) => <li key={l.to}><Link to={l.to} className="inline-flex min-h-[44px] items-center text-ash hover:text-gold-light">{l.label}</Link></li>)}</ul>
          </nav>
        ))}
        <div className="md:col-span-5">
          <h2 className="mb-2 text-base font-semibold text-white">Sports Wings, Colombo</h2>
          <p className="mb-4 text-ash">{site.address.join(', ')}</p>
          <Link to="/contact" className="inline-flex min-h-[44px] items-center gap-2 text-gold-light">Find the shop <span aria-hidden="true">↗</span></Link>
        </div>
      </Container>
      <Container className="mt-16 flex flex-col justify-between gap-2 border-t border-ash-dark pt-6 text-[0.875rem] text-ash sm:flex-row">
        <span className="font-brand tracking-wide text-ash-light">Sports Wings Private Limited</span>
        <span>Colombo, Sri Lanka</span>
      </Container>
    </footer>
  );
}

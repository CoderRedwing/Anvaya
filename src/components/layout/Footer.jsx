import Logo from '../visuals/Logo.jsx';
import Container from './Container.jsx';
import { site } from '../../data/site.js';
import { navItems } from '../../data/navigation.js';

export default function Footer() {
  return (
    <footer className="on-navy border-t border-rule-dark bg-navy py-14 text-paper">
      <Container className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-6">
          <Logo dark />
          <p className="mt-4 max-w-sm text-paper/70">
            A technology community, just beginning. Nothing here is built yet.
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-4">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {navItems.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} className="text-paper/80 hover:text-accent-light">{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <p className="label text-paper/60 md:col-span-2 md:text-right">&copy; {site.year} Anvaya</p>
      </Container>
    </footer>
  );
}

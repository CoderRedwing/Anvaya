import { useEffect, useRef, useState } from 'react';
import Logo from '../visuals/Logo.jsx';
import Button from '../ui/Button.jsx';
import { trackClick } from '../../lib/track.js';
import useActiveSection from '../../hooks/useActiveSection.js';
import { navItems } from '../../data/navigation.js';

const ids = navItems.map((n) => n.id);

export default function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);
  const menuRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const items = () => [btnRef.current, ...menuRef.current.querySelectorAll('a')];
    items()[1]?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus(); return; }
      if (e.key !== 'Tab') return;
      const list = items();
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper">
      <div className="container-shell flex h-16 items-center justify-between gap-6">
        <a href="#hero" aria-label="Anvaya, back to top" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-5">
            {navItems.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? 'location' : undefined}
                  className={`label border-b-2 py-1 transition-colors hover:text-accent-deep ${
                    active === n.id ? 'border-accent text-ink' : 'border-transparent text-ink-soft'
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Button href="#waitlist" onClick={() => trackClick('header_waitlist')} className="hidden !min-h-[40px] !px-4 !py-2 xl:inline-flex">
          Join the waitlist
        </Button>

        <button
          ref={btnRef}
          type="button"
          className="label min-h-[44px] border border-ink px-4 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="on-navy fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-navy text-paper md:hidden"
        >
          <nav aria-label="Mobile" className="container-shell py-10">
            <ul>
              {navItems.map((n) => (
                <li key={n.id} className="border-b border-rule-dark">
                  <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block py-4 font-display text-3xl">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <Button href="#waitlist" dark className="mt-10 w-full" onClick={() => { trackClick('menu_waitlist'); setOpen(false); }}>
              Join the waitlist
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}

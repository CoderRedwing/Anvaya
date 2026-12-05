import { useState } from 'react';
import Section from '../../layout/Section.jsx';
import Reveal from '../../ui/Reveal.jsx';
import { domains, related } from '../../../data/domains.js';

export default function Domains() {
  const [sel, setSel] = useState(null);
  const links = sel === null ? [] : related(sel);

  return (
    <Section id="domains" num={6} label="Our technical domains" theme="paper-deep">
      <Reveal>
        <h2 className="text-h2 max-w-3xl">Nine domains that work better together.</h2>
        <p className="prose-col mt-6 text-lg text-ink-soft">
          Real problems rarely fit one discipline. Select a domain to see which others it most often works with.
        </p>
      </Reveal>

      <Reveal className="mt-14" delay={100}>
        <ul className="grid gap-px border border-ink bg-ink md:grid-cols-3">
          {domains.map((d, i) => {
            const isSel = sel === i;
            const isRel = links.includes(i);
            return (
              <li key={d.name} className="bg-paper-deep">
                <button
                  type="button"
                  aria-pressed={isSel}
                  onClick={() => setSel(isSel ? null : i)}
                  onMouseEnter={() => setSel(i)}
                  onMouseLeave={() => setSel(null)}
                  onFocus={() => setSel(i)}
                  onBlur={() => setSel(null)}
                  className={`relative block h-full w-full p-6 text-left transition-colors duration-200 md:min-h-[210px] ${
                    isSel ? 'bg-ink text-paper' : isRel ? 'bg-paper' : ''
                  }`}
                >
                  {isRel && <span aria-hidden="true" className="absolute left-0 top-0 h-full w-1 bg-accent" />}
                  <h3 className="text-h3">{d.name}</h3>
                  <p className={`mt-3 text-[0.9375rem] ${isSel ? 'text-paper/80' : 'text-ink-soft'}`}>{d.text}</p>
                  {isRel && <span className="label mt-4 block text-accent-deep">Works closely with {domains[sel].name}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Section>
  );
}

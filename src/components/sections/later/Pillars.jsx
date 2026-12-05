import Section from '../../layout/Section.jsx';
import Reveal from '../../ui/Reveal.jsx';
import { pillars } from '../../../data/pillars.js';

const sw = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 };
const glyphs = [
  <g key="1" {...sw}><rect x="4" y="4" width="10" height="10" /><rect x="34" y="4" width="10" height="10" /><rect x="19" y="34" width="10" height="10" /><path d="M14 9h20M9 14l12 20M39 14L27 34" /></g>,
  <g key="2" {...sw}>{[6, 20, 34].flatMap((x) => [6, 20, 34].map((y) => <rect key={`${x}${y}`} x={x} y={y} width="8" height="8" fill={x === 20 && y === 20 ? '#D8431F' : 'none'} stroke={x === 20 && y === 20 ? '#D8431F' : 'currentColor'} />))}</g>,
  <g key="3" {...sw}><rect x="6" y="6" width="36" height="36" /><rect x="16" y="16" width="16" height="16" /><path d="M6 24h10M32 24h10" /></g>,
  <g key="4" {...sw}><path d="M4 44h10V32h10V20h10V8h10" /><path d="M34 8h10v10" stroke="#D8431F" /></g>,
  <g key="5" {...sw}><rect x="6" y="6" width="36" height="36" strokeDasharray="2 4" /><rect x="20" y="20" width="8" height="8" fill="#D8431F" stroke="#D8431F" /></g>,
];

export default function Pillars() {
  return (
    <Section id="pillars" num={5} label="What we want to build" tag="Proposed">
      <Reveal>
        <h2 className="text-h2 max-w-3xl">Five pillars, built one at a time.</h2>
        <p className="prose-col mt-6 text-lg text-ink-soft">
          These describe the ecosystem we are working towards. None of them is fully operating today.
        </p>
      </Reveal>
      <ol className="mt-14 border-b border-ink">
        {pillars.map((p, i) => (
          <Reveal as="li" key={p.title} className="grid items-start gap-6 border-t border-ink py-8 md:grid-cols-12 md:py-10">
            <span className="font-display text-5xl text-accent md:col-span-1 md:text-6xl" aria-hidden="true">{i + 1}</span>
            <h3 className="text-h2 md:col-span-5">{p.title}</h3>
            <p className="max-w-prose text-lg text-ink-soft md:col-span-4">{p.text}</p>
            <svg viewBox="0 0 48 48" className="hidden h-16 w-16 text-ink md:col-span-2 md:block md:justify-self-end" aria-hidden="true">
              {glyphs[i]}
            </svg>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

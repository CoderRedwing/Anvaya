import Section from '../../layout/Section.jsx';
import Reveal from '../../ui/Reveal.jsx';
import { problem } from '../../../data/problem.js';

export default function Problem() {
  return (
    <Section id="problem" num={2} label="The problem">
      <div className="grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <h2 className="text-poster">{problem.pull}</h2>
          <p className="prose-col mt-8 text-lg text-ink-soft">{problem.intro}</p>
        </Reveal>
        <Reveal className="lg:col-span-6" delay={120}>
          <ul className="relative border-l border-ink pl-8">
            {problem.rows.map((r) => (
              <li key={r.who} className="relative border-b border-rule py-6 first:pt-0">
                <span aria-hidden="true" className="absolute -left-[37px] top-2 h-[9px] w-[9px] bg-ink first:top-1" />
                <h3 className="text-h3">{r.who}</h3>
                <p className="mt-1 text-ink-soft">{r.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 border-l-4 border-accent pl-5 font-display text-h3">{problem.close}</p>
        </Reveal>
      </div>
    </Section>
  );
}

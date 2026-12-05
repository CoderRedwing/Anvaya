import Section from '../../layout/Section.jsx';
import Reveal from '../../ui/Reveal.jsx';
import { audience, levels } from '../../../data/audience.js';

export default function Audience() {
  return (
    <Section id="people" num={3} label="Who we are building for" theme="paper-deep">
      <Reveal>
        <h2 className="text-h2 max-w-3xl">Every domain. Every level of experience.</h2>
        <p className="prose-col mt-6 text-lg text-ink-soft">
          Anvaya is meant to be cross-domain and inclusive. A first-year student and a twenty-year engineer should both find a real place to contribute.
        </p>
      </Reveal>

      <Reveal as="ul" className="mt-14 grid gap-x-16 md:grid-cols-2" delay={100}>
        {audience.map((a) => (
          <li key={a.name} className="border-t border-ink/30 py-5">
            <h3 className="text-h3">{a.name}</h3>
            <p className="mt-1 text-ink-soft">{a.text}</p>
          </li>
        ))}
      </Reveal>

      <Reveal className="mt-16" delay={150}>
        <p className="label mb-4 text-ink-soft">Experience levels we expect to include</p>
        <ol className="flex flex-col gap-0 border border-ink sm:flex-row">
          {levels.map((l, i) => (
            <li key={l} className={`flex-1 px-5 py-4 font-display text-h3 ${i ? 'border-t border-ink sm:border-l sm:border-t-0' : ''}`}>
              {l}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-ink-soft">What you contribute matters more than where you start.</p>
      </Reveal>
    </Section>
  );
}

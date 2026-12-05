import Section from '../../layout/Section.jsx';
import Reveal from '../../ui/Reveal.jsx';
import ThreeSquares from '../../visuals/ThreeSquares.jsx';
import { beliefs } from '../../../data/beliefs.js';

const lines = ['Build for yourself.', 'Build with others.', 'Build for the place you belong.'];

export default function Manifesto() {
  return (
    <Section id="manifesto" num={9} label="Manifesto" theme="navy">
      <h2 className="sr-only">Our philosophy</h2>
      <div className="space-y-4 md:space-y-6">
        {lines.map((l, i) => (
          <Reveal key={l} delay={i * 150} className="flex items-center gap-6 md:gap-10">
            <ThreeSquares size={56} highlight={i + 1} accent="#F0694A" className="hidden shrink-0 text-paper/60 md:block" />
            <p className={`text-poster font-display ${i === 2 ? 'text-accent-light' : ''}`}>{l}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xl leading-relaxed text-paper/90">
            We are not trying to create another organisation where a few people benefit while everyone else simply follows instructions.
          </p>
          <p className="mt-6 text-xl leading-relaxed text-paper/90">
            We want an ecosystem where people can participate, contribute, learn, earn, lead and grow with what they help build.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="label mb-4 text-paper/60">We believe in</p>
          <ul>
            {beliefs.map((b) => (
              <li key={b} className="border-t border-rule-dark py-3 font-display text-h3 last:border-b">{b}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}

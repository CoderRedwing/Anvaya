import Section from '../../layout/Section.jsx';
import Reveal from '../../ui/Reveal.jsx';
import { journey } from '../../../data/journey.js';

export default function Journey() {
  return (
    <Section id="journey" num={7} label="How the ecosystem works" theme="navy" tag="Proposed model">
      <Reveal>
        <h2 className="text-h2 max-w-3xl">From learning to leading.</h2>
        <p className="prose-col mt-6 text-lg text-paper/80">
          A person should be able to move from learning, to contributing, to leading projects, and eventually to creating opportunities for others. This is the long-term model we are working towards. These programmes are not operating today.
        </p>
      </Reveal>

      <ol className="mt-16 grid gap-0 lg:grid-cols-7 lg:gap-3 lg:pb-8">
        {journey.map((j, i) => (
          <li key={j.step} className="stair border-l border-rule-dark py-5 pl-5 lg:border-l-0 lg:border-t-2 lg:border-accent-light lg:pl-0 lg:pt-5" style={{ '--step': i }}>
            <span className="label text-paper/60">Step {i + 1}</span>
            <h3 className="mt-1 text-h3">{j.step}</h3>
            <p className="mt-2 text-[0.9375rem] text-paper/75">{j.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

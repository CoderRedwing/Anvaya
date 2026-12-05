import Section from '../layout/Section.jsx';
import Reveal from '../ui/Reveal.jsx';

const steps = [
  { title: 'Join and learn together', text: 'Meet builders across domains and experience levels. Share what you know and learn from people further along.' },
  { title: 'Build real things', text: 'Form small teams to solve real problems. Graduates work next to experienced mentors on projects that matter.' },
  { title: 'Grow and reach further', text: 'Earn experience others recognise and, where projects allow, fair pay. Lead teams and connect with technologists around the world.' },
];

export default function HowItWorks() {
  return (
    <Section id="how" num={3} label="How it would work" theme="navy" tag="Proposed">
      <Reveal>
        <h2 className="text-h2 max-w-3xl">The plan we want to test with you.</h2>
        <p className="prose-col mt-6 text-lg text-paper/80">
          Nothing here is running yet. Join the waitlist and tell us whether it is worth building.
        </p>
      </Reveal>
      <ol className="mt-14 grid gap-px border border-rule-dark bg-rule-dark md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 120} className="bg-navy p-8">
            <span className="font-display text-5xl text-accent-light" aria-hidden="true">{i + 1}</span>
            <h3 className="mt-4 text-h3">{s.title}</h3>
            <p className="mt-3 text-paper/75">{s.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

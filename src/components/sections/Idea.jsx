import Section from '../layout/Section.jsx';
import Reveal from '../ui/Reveal.jsx';

const points = [
  {
    title: 'Real experience for graduates',
    text: 'Many graduates have the degree and the skills, but nobody to give them a first real project. We want to open that door with projects, mentors and work that counts as experience.',
  },
  {
    title: 'Real problems, close to home',
    text: 'Technology can help schools, small businesses, local bodies and communities across India. We want builders from every domain working on those problems together.',
  },
  {
    title: 'India in global technology',
    text: 'Over time, we want this community to reach beyond India: building in the open, working with technologists worldwide, and showing what Indian builders can do.',
  },
];

export default function Idea() {
  return (
    <Section id="idea" num={2} label="The idea">
      <div className="grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 className="text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.06] tracking-tight">
            Talent exists everywhere. Opportunities do not.
          </h2>
          <p className="prose-col mt-8 text-lg text-ink-soft">
            Anvaya is a community, not a company. We want it to be shaped by the people who join it.
          </p>
        </Reveal>

        <Reveal as="ol" className="lg:col-span-6 lg:col-start-7" delay={120}>
          {points.map((p, i) => (
            <li key={p.title} className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-ink py-7 last:border-b">
              <span className="font-display text-2xl text-accent" aria-hidden="true">{i + 1}</span>
              <div>
                <h3 className="text-h3">{p.title}</h3>
                <p className="mt-2 text-ink-soft">{p.text}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>

      <Reveal className="mt-16 border-l-4 border-accent pl-6 md:mt-20">
        <p className="max-w-3xl font-display text-h2">
          Today it is one founder and an idea. No members, partners or funding yet. We will build this with the people who want it.
        </p>
      </Reveal>
    </Section>
  );
}

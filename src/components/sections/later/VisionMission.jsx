import Section from '../../layout/Section.jsx';
import Reveal from '../../ui/Reveal.jsx';
import ThreeSquares from '../../visuals/ThreeSquares.jsx';

export default function VisionMission() {
  return (
    <Section id="vision" num={4} label="Vision and mission" theme="navy">
      <div className="grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-9">
          <p className="label mb-5 text-accent-light">Vision</p>
          <p className="font-display text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.15] tracking-tight">
            To build a collaborative, member-driven technology ecosystem connecting talent, knowledge, businesses and institutions across India and eventually beyond.
          </p>
        </Reveal>
        <div className="hidden lg:col-span-3 lg:flex lg:justify-end">
          <ThreeSquares size={120} highlight={3} accent="#F0694A" className="text-paper/70" />
        </div>
      </div>

      <Reveal className="mt-20 grid gap-8 lg:grid-cols-12" delay={120}>
        <div className="border-t border-rule-dark pt-6 lg:col-span-5">
          <p className="label mb-5 text-accent-light">Mission</p>
          <p className="text-xl leading-relaxed text-paper/90">
            To bring people, skills and technology together to solve real problems, develop useful solutions, create opportunities and contribute to India&rsquo;s technological and economic development.
          </p>
        </div>
        <div className="border-t border-rule-dark pt-6 lg:col-span-5 lg:col-start-8">
          <p className="label mb-5 text-paper/60">Where we are</p>
          <p className="text-paper/80">
            One founder, one idea and a long-term vision. No members, partners, funding or finished projects yet. We are building the foundation first, and we are saying so openly.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}

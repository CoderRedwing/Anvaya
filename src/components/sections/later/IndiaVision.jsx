import Section from '../../layout/Section.jsx';
import Reveal from '../../ui/Reveal.jsx';
import IndiaContour from '../../visuals/IndiaContour.jsx';

export default function IndiaVision() {
  return (
    <Section id="india" num={8} label="India-wide vision" tag="Future ambition">
      <div className="grid items-center gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <h2 className="text-h2">Connected teams, rooted in each state.</h2>
          <p className="prose-col mt-6 text-lg text-ink-soft">
            Our long-term ambition is to establish technology teams and communities across Indian states, joined by a common direction. Nothing here exists yet.
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div className="border-t border-ink pt-4">
              <h3 className="text-h3">A national network</h3>
              <p className="mt-2 text-ink-soft">Provides common direction, standards, coordination and shared opportunities.</p>
            </div>
            <div className="border-t border-ink pt-4">
              <h3 className="text-h3">State-level teams</h3>
              <p className="mt-2 text-ink-soft">Understand local challenges, connect with local businesses and institutions, identify talent and work on relevant projects.</p>
            </div>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-6" delay={120}>
          <IndiaContour className="mx-auto w-full max-w-md text-ink" />
          <p className="label mt-4 text-center text-ink-soft">Illustrative outline. No offices or chapters yet.</p>
        </Reveal>
      </div>
    </Section>
  );
}

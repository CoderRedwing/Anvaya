import Section from '../../layout/Section.jsx';
import Reveal from '../../ui/Reveal.jsx';
import Button from '../../ui/Button.jsx';
import { site } from '../../../data/site.js';

export default function Contact() {
  return (
    <Section id="contact" num={11} label="Contact" theme="navy">
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <h2 className="text-poster">Start a conversation.</h2>
          <a href={`mailto:${site.email}`} className="mt-8 inline-block break-all font-display text-h2 underline decoration-accent-light decoration-2 underline-offset-8 hover:text-accent-light">
            {site.email}
          </a>
          <div className="mt-10">
            <Button href={site.communityUrl} dark>Join the community</Button>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
          <p className="label mb-4 text-paper/60">Follow along</p>
          <ul>
            {site.socials.map((s) => (
              <li key={s.label} className="border-t border-rule-dark last:border-b">
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="block py-4 font-display text-h3 hover:text-accent-light">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

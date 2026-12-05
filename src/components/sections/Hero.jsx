import Container from '../layout/Container.jsx';
import Button from '../ui/Button.jsx';
import GridBackground from '../visuals/GridBackground.jsx';
import ThreeSquares from '../visuals/ThreeSquares.jsx';
import InterestMeter from '../ui/InterestMeter.jsx';
import { trackClick } from '../../lib/track.js';

export default function Hero() {
  return (
    <section id="hero" aria-label="Introduction" className="relative overflow-hidden bg-paper pb-20 pt-24 md:pb-28 md:pt-32 lg:pb-32 lg:pt-40">
      <GridBackground />
      <Container className="relative">
        <div className="rise label mb-10 flex items-center gap-4 text-ink-soft md:mb-14" style={{ animationDelay: '200ms' }}>
          <ThreeSquares size={22} highlight={3} />
          <span>A technology community, just beginning. Waitlist open.</span>
        </div>

        <h1 className="text-hero">
          <span className="rise block" style={{ animationDelay: '400ms' }}>Build for yourself.</span>
          <span className="rise block md:ml-12 lg:ml-24" style={{ animationDelay: '650ms' }}>Build with others.</span>
          <span className="rise block md:ml-24 lg:ml-48" style={{ animationDelay: '900ms' }}>
            Build for <span className="text-accent">the place you belong.</span>
          </span>
        </h1>

        <div className="rise mt-12 max-w-xl md:ml-24 lg:ml-48" style={{ animationDelay: '1150ms' }}>
          <p className="text-lg text-ink-soft">
            Anvaya is a community for people who build technology. We want to help recent graduates gain real experience, bring builders together to solve real problems in India, and take Indian talent to the world.
          </p>
          <InterestMeter className="mt-6 text-ink" />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#waitlist" onClick={() => trackClick('hero_waitlist')}>Join the waitlist</Button>
            <Button href="#idea" variant="outline">Read the idea</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

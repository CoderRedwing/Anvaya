import { useState } from 'react';
import Section from '../layout/Section.jsx';
import Reveal from '../ui/Reveal.jsx';
import InterestMeter from '../ui/InterestMeter.jsx';
import { sendSignup, countMeIn } from '../../lib/track.js';

export default function Waitlist() {
  const [email, setEmail] = useState('');
  const [trap, setTrap] = useState(''); // honeypot: bots fill this hidden field
  const [status, setStatus] = useState('idle'); // idle | sending | joined | counted | error

  const run = async (fn, next) => {
    setStatus('sending');
    try {
      await fn();
      setStatus(next);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (trap) return;
    run(() => sendSignup(email.trim()), 'joined');
  };

  const done = status === 'joined' || status === 'counted';

  return (
    <Section id="waitlist" num={4} label="Waitlist" theme="paper-deep">
      <div className="grid items-start gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <h2 className="text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.06] tracking-tight">Be there at the start.</h2>
          <InterestMeter className="mt-4 text-accent-deep" />
          <p className="prose-col mt-6 text-lg text-ink-soft">
            Join the waitlist and we will tell you when the community opens. Leave your email, or simply count yourself in.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-6" delay={120}>
          <div className="border border-ink bg-paper p-6 md:p-8">
            {done ? (
              <div role="status">
                <h3 className="text-h3">{status === 'joined' ? 'You are on the list.' : 'You are counted.'}</h3>
                <p className="mt-3 text-ink-soft">
                  {status === 'joined'
                    ? 'Thank you. We will write to you once, when the community opens.'
                    : 'Thank you. Come back any time, or join with your email to hear from us.'}
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate={false}>
                <label htmlFor="wl-email" className="font-medium">Your email</label>
                <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                  <input
                    id="wl-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="min-h-[52px] w-full border border-ink bg-paper px-4 text-ink placeholder:text-ink-soft/70"
                  />
                  <input
                    tabIndex="-1"
                    autoComplete="off"
                    aria-hidden="true"
                    name="website"
                    value={trap}
                    onChange={(e) => setTrap(e.target.value)}
                    className="absolute left-[-9999px]"
                  />
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="min-h-[52px] shrink-0 border border-ink bg-ink px-7 font-medium text-paper transition-colors hover:border-accent-deep hover:bg-accent-deep disabled:opacity-60"
                  >
                    {status === 'sending' ? 'Joining…' : 'Join the waitlist'}
                  </button>
                </div>
                <p className="mt-4 text-[0.9375rem] text-ink-soft">
                  No spam. One email, when there is something real to share.
                </p>
                {/* <button
                  type="button"
                  onClick={() => run(countMeIn, 'counted')}
                  className="mt-5 border-b border-ink pb-0.5 text-[0.9375rem] hover:border-accent-deep hover:text-accent-deep"
                >
                  Or just count me in, no email
                </button> */}
                <p role="alert" className="mt-4 text-accent-deep">
                  {status === 'error' ? 'Something went wrong. Please try again in a moment.' : ''}
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

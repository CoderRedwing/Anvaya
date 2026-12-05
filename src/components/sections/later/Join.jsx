import { useState } from 'react';
import Section from '../../layout/Section.jsx';
import Reveal from '../../ui/Reveal.jsx';
import Button from '../../ui/Button.jsx';
import { joinPaths, notPromised } from '../../../data/joinPaths.js';
import { site } from '../../../data/site.js';

const field = 'mt-1 w-full border border-ink bg-paper px-4 py-3 text-ink';

export default function Join() {
  const [form, setForm] = useState({ name: '', email: '', path: joinPaths[0].title, message: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // No backend: opens the visitor's email app with the details filled in.
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = `Founding contributor: ${form.path}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nI am joining as: ${form.path}\n\n${form.message}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <Section id="join" num={10} label="Join us at the beginning" theme="paper-deep">
      <Reveal>
        <h2 className="text-h2 max-w-3xl">Help shape the foundation.</h2>
        <p className="prose-col mt-6 text-lg text-ink-soft">
          We are inviting serious people to discuss the vision, challenge the model, contribute expertise and potentially help establish the founding team.
        </p>
      </Reveal>

      <ul className="mt-14 border-b border-ink">
        {joinPaths.map((p) => (
          <Reveal as="li" key={p.title} className="grid gap-3 border-t border-ink py-6 md:grid-cols-12">
            <h3 className="text-h3 md:col-span-5">{p.title}</h3>
            <p className="text-ink-soft md:col-span-7">{p.text}</p>
          </Reveal>
        ))}
      </ul>

      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <Reveal className="border border-ink p-6 lg:col-span-5">
          <h3 className="text-h3">What we are not promising</h3>
          <ul className="mt-4 space-y-2">
            {notPromised.map((n) => (
              <li key={n} className="flex gap-3 text-ink-soft"><span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-ink" />{n}</li>
            ))}
          </ul>
          <p className="mt-4 text-ink-soft">We are at the beginning. If that suits you, we would like to hear from you.</p>
          <Button href={site.formUrl} className="mt-6 w-full sm:w-auto">Open the joining form</Button>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <form onSubmit={onSubmit} className="grid gap-5">
            <p className="text-ink-soft">Prefer email? Fill this in and your email app will open with the details ready to send.</p>
            <label className="block">Your name
              <input required className={field} value={form.name} onChange={set('name')} autoComplete="name" />
            </label>
            <label className="block">Your email
              <input required type="email" className={field} value={form.email} onChange={set('email')} autoComplete="email" />
            </label>
            <label className="block">I am joining as
              <select className={field} value={form.path} onChange={set('path')}>
                {joinPaths.map((p) => <option key={p.title}>{p.title}</option>)}
              </select>
            </label>
            <label className="block">What would you like to contribute or discuss?
              <textarea rows="4" className={field} value={form.message} onChange={set('message')} />
            </label>
            <button type="submit" className="min-h-[48px] border border-ink bg-ink px-6 py-3 font-medium text-paper transition-colors hover:border-accent-deep hover:bg-accent-deep sm:w-fit">
              Send by email
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

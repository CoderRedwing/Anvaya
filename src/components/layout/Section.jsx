import Container from './Container.jsx';
import SectionLabel from '../ui/SectionLabel.jsx';

const themes = {
  paper: 'bg-paper text-ink border-rule',
  'paper-deep': 'bg-paper-deep text-ink border-rule',
  navy: 'on-navy bg-navy text-paper border-rule-dark',
};

export default function Section({ id, num, label, theme = 'paper', total = 4, tag, className = '', children }) {
  return (
    <section id={id} aria-label={label} className={`relative border-t py-24 md:py-32 lg:py-40 ${themes[theme]} ${className}`}>
      <Container>
        <SectionLabel num={num} total={total} label={label} tag={tag} dark={theme === 'navy'} />
        {children}
      </Container>
    </section>
  );
}

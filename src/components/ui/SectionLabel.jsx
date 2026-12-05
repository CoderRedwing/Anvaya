import StatusTag from './StatusTag.jsx';

export default function SectionLabel({ num, total = 4, label, tag, dark = false }) {
  return (
    <div className={`label mb-12 flex items-center gap-4 md:mb-16 ${dark ? 'text-paper/70' : 'text-ink-soft'}`}>
      <span>{String(num).padStart(2, '0')} / {total}</span>
      <span aria-hidden="true" className={`h-px w-10 ${dark ? 'bg-rule-dark' : 'bg-rule'}`} />
      <span>{label}</span>
      {tag && <StatusTag dark={dark} className="ml-auto">{tag}</StatusTag>}
    </div>
  );
}

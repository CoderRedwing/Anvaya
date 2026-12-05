export default function StatusTag({ children, dark = false, className = '' }) {
  return (
    <span
      className={`label inline-block border px-2 py-0.5 ${
        dark ? 'border-accent-light text-accent-light' : 'border-accent-deep text-accent-deep'
      } ${className}`}
    >
      {children}
    </span>
  );
}

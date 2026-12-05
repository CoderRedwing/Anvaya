import ThreeSquares from './ThreeSquares.jsx';

export default function Logo({ dark = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <ThreeSquares size={28} highlight={3} accent={dark ? '#F0694A' : '#D8431F'} />
      <span className="font-display text-[1.5rem] font-semibold leading-none tracking-tight">Anvaya</span>
    </span>
  );
}

const lines = Array.from({ length: 11 }, (_, i) => i + 1);

// Twelve-column survey grid. Lines draw in once on load.
export default function GridBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="container-shell h-full">
        <div className="relative h-full">
          {lines.map((i) => (
            <span
              key={i}
              className={`grid-line absolute bottom-0 top-0 w-px bg-rule/60 ${i % 3 !== 0 ? 'max-md:hidden' : ''}`}
              style={{ left: `${(i / 12) * 100}%`, animationDelay: `${i * 70}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

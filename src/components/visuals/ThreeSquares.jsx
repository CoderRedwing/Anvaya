// The Anvaya mark: three squares, each sharing a corner with the next.
// yourself -> others -> the place you belong.
const squares = [[0, 24], [12, 12], [24, 0]];

export default function ThreeSquares({ size = 36, highlight = 0, accent = '#D8431F', className = '', title }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
    >
      {squares.map(([x, y], i) => {
        const on = highlight === i + 1;
        return (
          <rect
            key={i}
            x={x + 0.75}
            y={y + 0.75}
            width="10.5"
            height="10.5"
            stroke={on ? accent : 'currentColor'}
            strokeWidth="1.5"
            fill={on ? accent : 'none'}
          />
        );
      })}
    </svg>
  );
}

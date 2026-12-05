// Simplified outline of India as dotted contour. No markers, offices or chapters.
const pts = [
  [74.3, 36.9], [77.0, 35.7], [78.9, 34.6], [79.0, 32.8], [78.7, 31.2], [80.2, 30.5], [80.4, 29.0],
  [81.9, 28.3], [84.0, 27.4], [86.0, 26.6], [88.1, 26.5], [88.2, 27.9], [89.0, 27.2], [89.9, 26.7],
  [92.0, 26.9], [92.5, 27.9], [95.0, 29.2], [96.2, 29.0], [97.3, 28.2], [96.0, 27.3], [95.2, 26.0],
  [94.6, 24.5], [93.2, 22.2], [92.3, 22.9], [91.6, 23.7], [91.2, 24.2], [90.3, 25.2], [89.8, 25.3],
  [89.0, 25.3], [88.5, 24.3], [88.9, 23.2], [88.7, 22.3], [88.1, 21.7], [87.0, 21.4], [86.5, 20.2],
  [85.0, 19.3], [83.3, 17.7], [82.3, 16.5], [80.3, 15.5], [80.2, 13.4], [79.9, 11.9], [79.8, 10.3],
  [78.2, 8.9], [77.5, 8.1], [76.5, 9.5], [75.5, 11.8], [74.6, 13.5], [73.8, 15.5], [73.0, 17.8],
  [72.8, 19.5], [72.8, 21.0], [70.5, 20.8], [69.0, 22.3], [70.2, 22.9], [68.5, 23.5], [68.2, 23.8],
  [69.5, 24.2], [71.0, 24.4], [70.5, 25.8], [70.0, 26.8], [70.8, 28.0], [72.2, 29.2], [73.3, 29.9],
  [74.5, 31.0], [74.7, 32.4], [73.8, 33.2], [74.0, 34.5],
];
const W = 420;
const H = 430;
const d = pts
  .map(([lon, lat], i) => `${i ? 'L' : 'M'}${((lon - 67.5) * 14).toFixed(1)} ${((37.5 - lat) * 14).toFixed(1)}`)
  .join('') + 'Z';

export default function IndiaContour({ className = '' }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role="img"
      aria-label="Dotted outline of India. Illustrative only; no offices or chapters exist yet."
    >
      <defs>
        <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect x="4" y="4" width="2" height="2" fill="currentColor" opacity="0.45" />
        </pattern>
        <clipPath id="india-clip"><path d={d} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#dots)" clipPath="url(#india-clip)" />
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="1 5" strokeLinecap="round" />
    </svg>
  );
}

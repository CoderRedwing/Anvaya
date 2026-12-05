/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F4F0E6',
        'paper-deep': '#EAE4D4',
        ink: '#1B1B1A',
        'ink-soft': '#4A4843',
        navy: '#0F1E33',
        'navy-soft': '#1B2D47',
        rule: '#CFC8B8',
        'rule-dark': '#2C3F5C',
        accent: '#D8431F', // large display + fills only
        'accent-deep': '#B5341A', // small text / hover on paper (AA)
        'accent-light': '#F0694A', // on navy (AA)
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        body: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        hero: ['clamp(2rem, 4.6vw, 4.5rem)', { lineHeight: '1.04', letterSpacing: '-0.02em' }],
        poster: ['clamp(2.25rem, 6vw, 5.5rem)', { lineHeight: '1.04', letterSpacing: '-0.02em' }],
        h2: ['clamp(1.9rem, 3.6vw, 3.25rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        h3: ['clamp(1.2rem, 1.8vw, 1.6rem)', { lineHeight: '1.25' }],
        label: ['0.8125rem', { lineHeight: '1.25rem', letterSpacing: '0.02em' }],
      },
      maxWidth: { shell: '1280px' },
    },
  },
  plugins: [],
};

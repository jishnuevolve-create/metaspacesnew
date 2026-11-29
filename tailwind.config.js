/** Design tokens live as CSS variables in src/styles/tokens.css; Tailwind maps onto them. */
const rgb = (name) => `rgb(var(--rgb-${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' },
    extend: {
      colors: {
        canvas: rgb('canvas'),
        sand: rgb('sand'),
        ink: rgb('ink'),
        muted: rgb('muted'),
        accent: { DEFAULT: rgb('accent'), ink: rgb('accent-ink'), soft: rgb('accent-soft') },
        umber: rgb('umber'),
        line: 'var(--c-line)',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 2rem + 5vw, 6.75rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.5rem, 1.8rem + 3.2vw, 4.75rem)', { lineHeight: '1', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(2rem, 1.5rem + 2vw, 3.25rem)', { lineHeight: '1.05', letterSpacing: '-0.01em' }],
        'display-sm': ['clamp(1.5rem, 1.25rem + 1vw, 2rem)', { lineHeight: '1.15' }],
        label: ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.14em' }],
      },
      maxWidth: { prose: '62ch', shell: '88rem' },
      transitionTimingFunction: { studio: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      boxShadow: { soft: '0 24px 60px -32px rgba(41, 37, 31, 0.35)', lift: '0 12px 32px -18px rgba(41, 37, 31, 0.45)' },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: [
    './app.vue',
    './layouts/**/*.{vue,ts,tsx}',
    './pages/**/*.{vue,ts,tsx}',
    './components/**/*.{vue,ts,tsx}',
    './composables/**/*.{ts,tsx}',
    './resux.config.ts',
    './public/standalone-preview.html'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-ar-body)', 'var(--font-en-body)', 'sans-serif'],
        display: ['var(--font-ar-heading)', 'var(--font-en-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace']
      },
      colors: {
        chambers: {
          bg: 'var(--bg)',
          surface: 'var(--surface)',
          alt: 'var(--surface-alt)',
          ink: 'var(--ink)',
          muted: 'var(--ink-muted)',
          border: 'var(--border)',
          accent: 'var(--accent)',
          soft: 'var(--accent-soft)'
        },
        forest: {
          50: '#F0F7F4',
          100: '#DCECE3',
          600: '#2D6A4F',
          700: '#1B4332',
          800: '#132F23',
          900: '#0D2018'
        },
        amber: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          600: '#B45309',
          700: '#9A3412',
          800: '#7C2D12'
        }
      }
    }
  },
  plugins: []
};

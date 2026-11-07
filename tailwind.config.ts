import type { Config } from 'tailwindcss'

// Primary color is driven by CSS vars so [data-theme] on <html> can swap it (see globals.css)
const blue = Object.fromEntries(
  [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((n) => [n, `rgb(var(--blue-${n}) / <alpha-value>)`])
)

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        jakarta: ['var(--font-jakarta)', 'sans-serif'],
        lora: ['var(--font-lora)', 'serif'],
      },
      colors: {
        blue,
        brand: { DEFAULT: '#2563EB', light: '#EFF6FF', dark: '#1D4ED8' },
        teal: { DEFAULT: '#0D9488', light: '#F0FDFA' },
        // Brand palette (see docs: navy primary, clinical blue secondary, one teal accent)
        navy: { DEFAULT: 'rgb(var(--navy) / <alpha-value>)', 800: 'rgb(var(--navy-800) / <alpha-value>)', 700: 'rgb(var(--navy-700) / <alpha-value>)' },
        clinical: { DEFAULT: '#13579B', dark: '#0F4680', light: '#E8F1FA' },
        accent: { DEFAULT: 'rgb(var(--accent) / <alpha-value>)', dark: 'rgb(var(--accent-dark) / <alpha-value>)', light: 'rgb(var(--accent-light) / <alpha-value>)' },
        // dark surfaces tinted per theme; lighter slates stay neutral for readability
        slate: { 800: 'rgb(var(--slate-800) / <alpha-value>)', 900: 'rgb(var(--slate-900) / <alpha-value>)', 950: 'rgb(var(--slate-950) / <alpha-value>)' }, // DEFAULT passes AA with white text
        mist: '#F5F8FB',
        steel: '#D9E2EC',
      },
      animation: {
        float: 'floating 3s ease-in-out infinite',
      },
      keyframes: {
        floating: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
export default config

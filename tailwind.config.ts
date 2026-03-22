import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#0A0A0A',
          deep: '#111111',
          card: '#181818',
          border: '#2A2A2A',
          red: '#C0392B',
          'red-bright': '#E74C3C',
          chrome: '#C8C8C8',
          'chrome-dim': '#888888',
          muted: '#555555',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      spacing: {
        section: '7rem',
      },
    },
  },
  plugins: [],
}
export default config

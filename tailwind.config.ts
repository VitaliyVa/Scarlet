import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './stories/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'radio-canada': ['var(--font-radio-canada)', 'sans-serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
        geologica: ['var(--font-geologica)', 'sans-serif'],
      },
      colors: {
        textColor: 'var(--textColor)',
        textColorLight: 'var(--placeholder)',
        solidOutlines: 'var(--solidOutlines)',
        accent: 'var(--accent)',
        accentLight: 'var(--accentLight)',
        gradient: 'var(--gradient)',
        background: 'var(--background)',
        hoverBg: 'var(--hoverBg)',
        dark: 'var(--dark)',
        gold: 'var(--gold)',
        goldBase: '#EDB541',
      },
      borderRadius: {
        DEFAULT: 'var(--radius)',
      },
      screens: {
        'max-1920': { max: '1920px' },
        'max-1780': { max: '1780px' },
        'max-1536': { max: '1536px' },
        'max-1440': { max: '1440px' },
        'max-1280': { max: '1280px' },
        'max-1024': { max: '1024px' },
        'max-900': { max: '900px' },
        'max-720': { max: '720px' },
        'max-450': { max: '450px' },
        'max-375': { max: '375px' },
      },
    },
  },
  plugins: [],
}

export default config

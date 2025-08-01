import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'navy': '#1A2238',
        'warm-gray': '#4B4B4B',
        'soft-ivory': '#F9F1E7',
        'burnt-sienna': '#D94F04',
        'muted-gold': '#D4A017',
      },
    },
  },
  plugins: [],
}
export default config

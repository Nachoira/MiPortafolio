import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        tablero: '#17233B',
        'tablero-2': '#223357',
        fondo: '#EDF0F3',
        papel: '#FBFAF6',
        tinta: '#141B26',
        suave: '#46515F',
        linea: '#C9D1DA',
        carmesi: '#B3202F',
        wsp: '#0E8A45',
      },
      fontFamily: {
        sans: ['"Archivo Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        ficha: ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
export default config;

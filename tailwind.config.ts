import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#0b1220',
        dune: '#1f2937',
        ember: '#ea7f2f',
        haze: '#d9d8d3',
        cloud: '#f5f7fb',
      },
    },
  },
  plugins: [],
};

export default config;

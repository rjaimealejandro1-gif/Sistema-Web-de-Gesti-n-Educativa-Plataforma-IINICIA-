import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: 'class',
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        iinicia: {
          primary: '#0067FF',
          primaryHover: '#005EE9',
          navy: '#0F172A',
          midnight: '#070614',
          space: '#0A1128',
          cardDark: '#0D183A',
          lightBlue: '#E7F6FF',
          slateBorder: '#D1DAE5',
          darkBorder: '#1E293B',
          accentGreen: '#00C853',
          accentCyan: '#0284C7',
          trustGold: '#F59E0B',
        },
      },
      fontFamily: {
        sans: ['var(--font-body)', 'DM Sans', 'sans-serif'],
        display: ['var(--font-display)', 'Outfit', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;

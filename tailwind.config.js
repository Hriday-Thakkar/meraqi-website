/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Manrope', 'sans-serif'],
      },
      colors: {
        bg: {
          primary: '#050814',
          surface: '#0A1222',
          card: '#0D162A',
          card2: '#101D36',
        },
        accent: {
          blue: '#60A5FA',
          'blue-light': '#BAE6FD',
          'blue-dim': '#2563EB',
          cyan: '#2DD4BF',
          'cyan-dim': '#0F766E',
          violet: '#F59E0B',
          'violet-dim': '#EA580C',
          teal: '#5EEAD4',
        },
        ink: {
          primary: '#F8FAFC',
          secondary: '#A8B6CC',
          muted: '#64748B',
          faint: '#23314A',
        },
        line: {
          DEFAULT: 'rgba(186,230,253,0.08)',
          strong: 'rgba(186,230,253,0.14)',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-gradient': 'radial-gradient(ellipse 80% 80% at 50% -20%, rgba(96,165,250,0.18) 0%, rgba(45,212,191,0.08) 35%, transparent 60%)',
        'glow-blue': 'radial-gradient(circle, rgba(96,165,250,0.24) 0%, transparent 70%)',
        'glow-cyan': 'radial-gradient(circle, rgba(45,212,191,0.18) 0%, transparent 70%)',
        'glow-violet': 'radial-gradient(circle, rgba(245,158,11,0.16) 0%, transparent 70%)',
      },
      animation: {
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
      },
      boxShadow: {
        'glow-blue': '0 0 40px rgba(96,165,250,0.22), 0 0 80px rgba(96,165,250,0.08)',
        'glow-blue-sm': '0 0 20px rgba(96,165,250,0.26)',
        'glow-cyan': '0 0 40px rgba(45,212,191,0.16)',
        'glow-violet': '0 0 40px rgba(245,158,11,0.18)',
        'card': '0 1px 0 rgba(255,255,255,0.05), 0 10px 30px rgba(0,0,0,0.42)',
        'card-hover': '0 1px 0 rgba(255,255,255,0.08), 0 12px 44px rgba(0,0,0,0.52), 0 0 40px rgba(96,165,250,0.1)',
      },
    },
  },
  plugins: [],
};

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
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Syne', 'Inter', 'sans-serif'],
      },
      colors: {
        bg: {
          primary: '#04060E',
          surface: '#07091A',
          card: '#0A0D1F',
          card2: '#0D1128',
        },
        accent: {
          blue: '#6366F1',
          'blue-light': '#818CF8',
          'blue-dim': '#4F46E5',
          cyan: '#22D3EE',
          'cyan-dim': '#0891B2',
          violet: '#8B5CF6',
          'violet-dim': '#7C3AED',
          teal: '#14B8A6',
        },
        ink: {
          primary: '#F1F5F9',
          secondary: '#94A3B8',
          muted: '#475569',
          faint: '#1E293B',
        },
        line: {
          DEFAULT: 'rgba(255,255,255,0.06)',
          strong: 'rgba(255,255,255,0.12)',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-gradient': 'radial-gradient(ellipse 80% 80% at 50% -20%, rgba(99,102,241,0.15) 0%, transparent 60%)',
        'glow-blue': 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)',
        'glow-cyan': 'radial-gradient(circle, rgba(34,211,238,0.15) 0%, transparent 70%)',
        'glow-violet': 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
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
        'glow-blue': '0 0 40px rgba(99,102,241,0.2), 0 0 80px rgba(99,102,241,0.08)',
        'glow-blue-sm': '0 0 20px rgba(99,102,241,0.25)',
        'glow-cyan': '0 0 40px rgba(34,211,238,0.15)',
        'glow-violet': '0 0 40px rgba(139,92,246,0.2)',
        'card': '0 1px 0 rgba(255,255,255,0.04), 0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 1px 0 rgba(255,255,255,0.08), 0 8px 40px rgba(0,0,0,0.5), 0 0 40px rgba(99,102,241,0.08)',
      },
    },
  },
  plugins: [],
};

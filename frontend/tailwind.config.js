/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f0f0f',
        cream: '#f4efe6',
        mist: '#b6bcc7',
        neon: '#56b6ff',
        gold: '#ffcf70',
        glass: 'rgba(255,255,255,0.08)',
      },
      fontFamily: {
        sans: ['Space Grotesk', 'sans-serif'],
        display: ['Cormorant Garamond', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(86,182,255,0.18), 0 24px 80px rgba(8,16,32,0.55)',
        gold: '0 0 40px rgba(255,207,112,0.35)',
      },
      backgroundImage: {
        spotlight: 'radial-gradient(circle at center, rgba(86,182,255,0.2), transparent 42%)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 8s linear infinite',
        drift: 'drift 18s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        drift: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(20px, -30px, 0)' },
          '100%': { transform: 'translate3d(0, 0, 0)' },
        },
      },
    },
  },
  plugins: [],
};

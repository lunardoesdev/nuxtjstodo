import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        brand: {
          sky: '#38BDF8',
          mint: '#34D399',
          lemon: '#FACC15',
          coral: '#FB7185',
          berry: '#A855F7',
          ink: '#0F172A'
        }
      },
      fontFamily: {
        display: ['"Baloo 2"', 'system-ui', 'sans-serif'],
        body: ['"Space Grotesk"', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        candy: '0 20px 45px -20px rgba(15, 23, 42, 0.35)',
        glow: '0 0 30px rgba(56, 189, 248, 0.45)'
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' }
        },
        pop: {
          '0%': { opacity: '0', transform: 'scale(0.98) translateY(8px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' }
        }
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        pop: 'pop 0.6s ease-out both'
      }
    }
  },
  plugins: []
}

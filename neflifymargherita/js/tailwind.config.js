/* ===================================
   Tailwind CSS Custom Configuration
   =================================== */

tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        body: ['Poppins', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
      },
      colors: {
        tomato: {
          50:  '#FFF5F3',
          100: '#FFE5E0',
          200: '#FEB9AC',
          300: '#FD8B78',
          400: '#F75C48',
          500: '#E63946',
          600: '#C2212F',
          700: '#8C1620',
        },
        cream: {
          50:  '#FFFAF5',
          100: '#FBF1E4',
          200: '#F5E6D3',
          300: '#EAD3B8',
        },
        wood: {
          400: '#A67448',
          500: '#8B5A3C',
          600: '#6B4226',
          700: '#4A2D1A',
        },
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    }
  }
};
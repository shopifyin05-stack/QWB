/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0D2537',
          50: '#F1F5F8',
          100: '#DCE5EC',
          200: '#B8C9D6',
          600: '#1D425E',
          700: '#15344B',
          800: '#0D2537',
          900: '#081824',
        },
        paper: {
          DEFAULT: '#FAF9F6',
          warm: '#F4F1EA',
          card: '#FFFFFF',
          line: '#E4E0D8',
        },
        verified: {
          DEFAULT: '#0F766E',
          dark: '#0B5A54',
          light: '#CCFBF1',
          soft: '#ECFDF5',
        },
        ambermark: {
          DEFAULT: '#C2410C',
          soft: '#FFF7ED',
          border: '#FDBA74',
        },
        ink: {
          DEFAULT: '#0D2537',
          muted: '#4A5A6A',
          subtle: '#64748B',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(13, 37, 55, 0.04), 0 8px 24px -12px rgba(13, 37, 55, 0.08)',
        sheet: '0 1px 3px rgba(13, 37, 55, 0.06), 0 20px 48px -20px rgba(13, 37, 55, 0.16)',
        elevated: '0 12px 32px -12px rgba(13, 37, 55, 0.18)',
      },
    },
  },
  plugins: [],
};

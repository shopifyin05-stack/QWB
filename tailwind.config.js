/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#071435',
          secondary: '#2B3A5E',
          muted: '#526283',
        },
        action: {
          DEFAULT: '#0B40F1',
          hover: '#0832C4',
          soft: '#EEF3FF',
        },
        marker: {
          DEFAULT: '#FFC928',
          soft: '#FFF5D6',
          ink: '#7C5100',
        },
        teal: {
          DEFAULT: '#007665',
          hover: '#005F51',
          tint: '#DDF9F2',
          grid: '#C9EFE5',
        },
        jee: {
          tint: '#E8F0FF',
          grid: '#DCE6FB',
        },
        bio: {
          tint: '#ECE8FC',
        },
        chem: {
          tint: '#FFF5D6',
        },
        math: {
          tint: '#ECE9FE',
        },
        success: {
          DEFAULT: '#068A44',
          bright: '#1BC47D',
          soft: '#E5FCF2',
          border: '#6BC295',
        },
        danger: {
          DEFAULT: '#9F1E1E',
          soft: '#FFF1EF',
          border: '#F3B8B2',
        },
        line: {
          DEFAULT: '#CBD5E8',
          soft: '#DCE4F2',
          grid: '#E5EDF8',
        },
      },
      fontFamily: {
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        math: ['"STIX Two Text"', 'Cambria', '"Times New Roman"', 'Georgia', 'serif'],
      },
      borderRadius: {
        card: '16px',
        btn: '10px',
      },
      maxWidth: {
        page: '1280px',
      },
      boxShadow: {
        card: '0 2px 12px -2px rgba(7, 20, 53, 0.05)',
        popover: '0 14px 36px -8px rgba(7, 20, 53, 0.16), 0 2px 8px -2px rgba(7, 20, 53, 0.06)',
      },
    },
  },
  plugins: [],
};

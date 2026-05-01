/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0D0D0D',
          soft: '#1A1A1A',
          muted: '#3D3D3D',
          light: '#6B6B6B',
          faint: '#9A9A9A',
        },
        cream: {
          DEFAULT: '#FAFAF8',
          warm: '#F5F0E8',
          paper: '#FFFDF9',
          border: '#E8E4DC',
        },
        gold: {
          DEFAULT: '#C9933A',
          light: '#E8B86D',
          dark: '#A07028',
          pale: '#FDF3E3',
        },
        coral: {
          DEFAULT: '#E85D4A',
          light: '#FF8A7A',
          dark: '#C4402E',
          pale: '#FFF0EE',
        },
        sage: {
          DEFAULT: '#4A7C59',
          light: '#7BA88A',
          dark: '#2E5C3A',
          pale: '#EEF5F1',
        },
        violet: {
          blog: '#7B6FA0',
          light: '#A899CC',
          dark: '#5A507A',
          pale: '#F2F0F8',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        editorial: ['"Playfair Display"', 'Georgia', 'serif'],
        reading: ['Lora', 'Georgia', 'serif'],
        ui: ['"DM Sans"', 'system-ui', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        'hero': ['clamp(3.5rem, 8vw, 7rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'hero-sm': ['clamp(2.5rem, 5vw, 4.5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'editorial': ['clamp(1.5rem, 3vw, 2.5rem)', { lineHeight: '1.2' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'editorial': '0 4px 40px rgba(13,13,13,0.08), 0 1px 3px rgba(13,13,13,0.04)',
        'card': '0 2px 20px rgba(13,13,13,0.06), 0 1px 4px rgba(13,13,13,0.04)',
        'hover': '0 20px 60px rgba(13,13,13,0.12), 0 4px 16px rgba(13,13,13,0.06)',
        'gold': '0 8px 32px rgba(201,147,58,0.25)',
        'ink': '0 8px 32px rgba(13,13,13,0.2)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'ink-drip': 'inkDrip 1.5s ease-out forwards',
        'reveal-up': 'revealUp 0.8s cubic-bezier(0.16,1,0.3,1) forwards',
        'reveal-left': 'revealLeft 0.8s cubic-bezier(0.16,1,0.3,1) forwards',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'marquee': 'marquee 30s linear infinite',
        'marquee2': 'marquee2 30s linear infinite',
        'typewriter': 'typewriter 3s steps(40) forwards',
        'blink': 'blink 1s step-end infinite',
        'breathe': 'breathe 4s ease-in-out infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
        inkDrip: {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top', opacity: 0 },
          '60%': { transform: 'scaleY(1.05)', transformOrigin: 'top', opacity: 1 },
          '100%': { transform: 'scaleY(1)', transformOrigin: 'top', opacity: 1 },
        },
        revealUp: {
          '0%': { opacity: 0, transform: 'translateY(40px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        revealLeft: {
          '0%': { opacity: 0, transform: 'translateX(-40px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201,147,58,0.4)' },
          '50%': { boxShadow: '0 0 0 12px rgba(201,147,58,0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        marquee2: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        typewriter: {
          '0%': { width: 0 },
          '100%': { width: '100%' },
        },
        blink: {
          '0%, 100%': { borderColor: 'transparent' },
          '50%': { borderColor: 'currentColor' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: 0.7 },
          '50%': { transform: 'scale(1.05)', opacity: 1 },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E\")",
        'gold-gradient': 'linear-gradient(135deg, #C9933A 0%, #E8B86D 50%, #C9933A 100%)',
        'ink-gradient': 'linear-gradient(135deg, #0D0D0D 0%, #3D3D3D 100%)',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      screens: {
        'xs': '375px',
      },
    },
  },
  plugins: [],
};
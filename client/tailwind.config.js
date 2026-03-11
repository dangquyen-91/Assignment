/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Mocha Mousse Collection - Pantone 2025
        mocha: {
          DEFAULT: '#A47764',
          light: '#C49A8A',
          dark: '#8B6354',
        },
        plum: {
          DEFAULT: '#5D3A4D',
          light: '#7A5269',
          dark: '#3D2633',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E5C76A',
          dark: '#B8960F',
        },
        champagne: {
          DEFAULT: '#F7F3EE',
          dark: '#EDE5DB',
        },
        espresso: {
          DEFAULT: '#2D2420',
          light: '#4A3D36',
        },
        cocoa: {
          DEFAULT: '#3D2C24',
          light: '#7A6B63',
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        'bento': '1.75rem',
        'bento-lg': '2.5rem',
        'bento-sm': '1rem',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'bento-float': 'bento-float 6s ease-in-out infinite',
        'bento-pulse': 'bento-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bento-shimmer': 'bento-shimmer 2s linear infinite',
        'bento-scale': 'bento-scale 0.3s ease-out',
        'bento-glow': 'bento-glow 2s ease-in-out infinite alternate',
        // New modern animations
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        'fade-in-down': 'fade-in-down 0.6s ease-out forwards',
        'slide-in-left': 'slide-in-left 0.5s ease-out forwards',
        'slide-in-right': 'slide-in-right 0.5s ease-out forwards',
        'bounce-in': 'bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards',
        'scale-in': 'scale-in 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'gradient-shift': 'gradient-shift 3s ease infinite',
        'skeleton': 'skeleton 1.5s ease-in-out infinite',
        'wiggle': 'wiggle 0.5s ease-in-out',
        'heartbeat': 'heartbeat 1.5s ease-in-out infinite',
        'rotate-slow': 'rotate-slow 8s linear infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 2px 8px rgba(218, 165, 32, 0.4)' },
          '100%': { boxShadow: '0 4px 15px rgba(255, 215, 0, 0.6)' },
        },
        'bento-float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'bento-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        'bento-shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'bento-scale': {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'bento-glow': {
          '0%': { boxShadow: '0 4px 20px rgba(164, 119, 100, 0.2)' },
          '100%': { boxShadow: '0 8px 30px rgba(212, 175, 55, 0.3)' },
        },
        // New keyframes
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-down': {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-left': {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'bounce-in': {
          '0%': { opacity: '0', transform: 'scale(0.3)' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'skeleton': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'wiggle': {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        'heartbeat': {
          '0%, 100%': { transform: 'scale(1)' },
          '14%': { transform: 'scale(1.1)' },
          '28%': { transform: 'scale(1)' },
          '42%': { transform: 'scale(1.1)' },
          '70%': { transform: 'scale(1)' },
        },
        'rotate-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      backdropBlur: {
        'bento': '12px',
      },
      boxShadow: {
        'bento': '0 8px 32px rgba(0, 0, 0, 0.08)',
        'bento-hover': '0 16px 48px rgba(0, 0, 0, 0.12)',
        'bento-glass': '0 8px 32px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
}

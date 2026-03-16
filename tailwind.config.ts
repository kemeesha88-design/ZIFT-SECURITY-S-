import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1440px',
      },
    },
    extend: {
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        headline: ['"Space Grotesk"', 'sans-serif'],
        code: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        // Custom Palette
        'abyss': 'hsl(var(--abyss))',
        'deep-space': 'hsl(var(--deep-space))',
        'obsidian': 'hsl(var(--obsidian))',
        'slate': 'hsl(var(--slate))',
        
        'plasma-cyan': 'hsl(var(--plasma-cyan))',
        'electric-blue': 'hsl(var(--electric-blue))',
        
        'threat-red': 'hsl(var(--threat-red))',
        'ember': 'hsl(var(--ember))',
        
        'secure-green': 'hsl(var(--secure-green))',
        'matrix': 'hsl(var(--matrix))',
        
        'royal-purple': 'hsl(var(--royal-purple))',
        'gold-premium': 'hsl(var(--gold-premium))',
        
        'ghost-white': 'hsl(var(--ghost-white))',
        'silver': 'hsl(var(--silver))',
        'mist': 'hsl(var(--mist))',
        'dim': 'hsl(var(--dim))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        marquee: {
            '0%': { transform: 'translateX(0%)' },
            '100%': { transform: 'translateX(-50%)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'marquee': 'marquee 60s linear infinite',
        'scan': 'scan 3s ease-in-out infinite',
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(hsl(var(--border) / 0.1) 1px, transparent 1px), linear-gradient(to right, hsl(var(--border) / 0.1) 1px, hsl(var(--background)) 1px);",
      },
      backgroundSize: {
        'grid-pattern': "2rem 2rem",
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;

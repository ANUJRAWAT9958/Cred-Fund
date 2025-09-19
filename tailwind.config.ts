import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        xs: "475px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1400px",
      },
    },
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
          blue: "hsl(var(--primary-blue))",
          indigo: "hsl(var(--primary-indigo))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
          teal: "hsl(var(--secondary-teal))",
          amber: "hsl(var(--secondary-amber))",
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
        neutral: {
          white: "hsl(var(--neutral-white))",
          lightGrey: "hsl(var(--neutral-light-grey))",
          lightTeal: "hsl(var(--neutral-light-teal))",
          slateGrey: "hsl(var(--neutral-slate-grey))",
          charcoal: "hsl(var(--neutral-charcoal))",
        },
        success: "hsl(var(--success-green))",
        error: "hsl(var(--error-red))",
        info: "hsl(var(--info-blue))",
      },
      backgroundImage: {
        'gradient-primary': 'var(--gradient-primary)',
        'gradient-secondary': 'var(--gradient-secondary)',
        'gradient-hero': 'var(--gradient-hero)',
        'gradient-subtle': 'var(--gradient-subtle)',
      },
      boxShadow: {
        'card': 'var(--shadow-card)',
        'cta': 'var(--shadow-cta)',
        'elevated': 'var(--shadow-elevated)',
      },
      fontSize: {
        'hero': ['var(--text-hero)', { lineHeight: '1.1', fontWeight: '700' }],
        'headline': ['var(--text-headline)', { lineHeight: '1.2', fontWeight: '600' }],
        'subhead': ['var(--text-subhead)', { lineHeight: '1.4', fontWeight: '500' }],
        'body-large': ['var(--text-body-large)', { lineHeight: '1.6' }],
        'body': ['var(--text-body)', { lineHeight: '1.6' }],
      },
      spacing: {
        'touch': 'var(--touch-target)',
        'mobile': 'var(--mobile-padding)',
        'mobile-sm': 'var(--mobile-margin)',
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

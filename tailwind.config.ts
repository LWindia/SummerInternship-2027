import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class"],
    content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		fontFamily: {
  			khand: [
  				'Khand-Regular',
  				'Arial',
  				'sans-serif'
  			]
  		},
  		colors: {
  			// LinuxWorld 60-30-10 palette. Values live in globals.css (:root --lw-*).
  			lw: {
  				white: 'rgb(var(--lw-white) / <alpha-value>)',
  				mist: 'rgb(var(--lw-mist) / <alpha-value>)',
  				soft: 'rgb(var(--lw-soft) / <alpha-value>)',
  				line: 'rgb(var(--lw-line) / <alpha-value>)',
  				ink: 'rgb(var(--lw-ink) / <alpha-value>)',
  				'ink-2': 'rgb(var(--lw-ink-2) / <alpha-value>)',
  				charcoal: 'rgb(var(--lw-charcoal) / <alpha-value>)',
  				body: 'rgb(var(--lw-body) / <alpha-value>)',
  				subtle: 'rgb(var(--lw-subtle) / <alpha-value>)',
  				red: 'rgb(var(--lw-red) / <alpha-value>)',
  				'red-hover': 'rgb(var(--lw-red-hover) / <alpha-value>)',
  				'red-deep': 'rgb(var(--lw-red-deep) / <alpha-value>)',
  				'red-bright': 'rgb(var(--lw-red-bright) / <alpha-value>)'
  			},
  			background: 'hsl(var(--background))',
  			backgroundColor: 'rgb(var(--lw-ink-2))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))'
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		keyframes: {
  			float: {
  				'0%, 100%': { transform: 'translateY(0)' },
  				'50%': { transform: 'translateY(-14px)' }
  			},
  			glow: {
  				'0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
  				'50%': { opacity: '0.9', transform: 'scale(1.15)' }
  			},
  			marquee: {
  				from: { transform: 'translateX(0)' },
  				to: { transform: 'translateX(-50%)' }
  			},
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		},
  		animation: {
  			float: 'float 6s ease-in-out infinite',
  			glow: 'glow 5s ease-in-out infinite',
  			marquee: 'marquee 30s linear infinite',
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		}
  	},
  	animation: {
  		scroll: 'scroll 40s linear infinite'
  	},
  	keyframes: {
  		scroll: {
  			'0%': {
  				transform: 'translateX(0)'
  			},
  			'100%': {
  				transform: 'translateX(calc(-300px * 7))'
  			}
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;

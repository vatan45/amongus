import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Among Us crewmate palette */
        crew: {
          red: "#C51111",
          blue: "#132ED1",
          green: "#117F2D",
          yellow: "#F5F557",
          orange: "#ED5F21",
          pink: "#ED53B9",
          purple: "#6B2FBB",
          cyan: "#39FEDC",
          white: "#D6E0F0",
          black: "#3F474E",
        },
        /* Space-themed UI colors */
        space: {
          900: "#0B0D17",
          800: "#111427",
          700: "#191D38",
          600: "#242848",
          500: "#2E3358",
        },
        glass: {
          DEFAULT: "rgba(255,255,255,0.06)",
          border: "rgba(255,255,255,0.10)",
          hover: "rgba(255,255,255,0.12)",
        },
      },
      fontFamily: {
        display: [
          '"Baloo 2"',
          '"Fredoka"',
          "ui-rounded",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        body: [
          '"Fredoka"',
          '"Baloo 2"',
          "ui-rounded",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      backgroundImage: {
        "space-gradient":
          "radial-gradient(ellipse at 50% 0%, rgba(180,30,30,0.35) 0%, rgba(11,13,23,0) 60%), linear-gradient(180deg, #0B0D17 0%, #111427 100%)",
      },
      keyframes: {
        twinkle: {
          "0%, 100%": { opacity: "0.2" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(-2%)' },
          '50%': { transform: 'translateY(2%)' },
        },
        tumble: {
          '0%': { transform: 'translate(-100vw, -10vh) rotate(0deg)' },
          '100%': { transform: 'translate(100vw, 10vh) rotate(720deg)' },
        },
        typewriter: {
          '0%': { width: '0%', opacity: '0' },
          '1%': { opacity: '1' },
          '100%': { width: '100%', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        popOut: {
          '0%': { transform: 'scale(0.3)', opacity: '0', filter: 'blur(10px)' },
          '60%': { transform: 'scale(1.25)', opacity: '1', filter: 'blur(0px)' },
          '80%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { transform: 'scale(1)', filter: 'drop-shadow(0 0 25px rgba(245,245,87,0.8))' },
          '50%': { transform: 'scale(1.05)', filter: 'drop-shadow(0 0 45px rgba(245,245,87,1))' },
        }
      },
      animation: {
        twinkle: "twinkle 3s ease-in-out infinite",
        "twinkle-slow": "twinkle 5s ease-in-out infinite",
        "twinkle-fast": "twinkle 2s ease-in-out infinite",
        float: "float 4s ease-in-out infinite",
        "slide-up": "slide-up 0.6s ease-out forwards",
        'bounce-subtle': 'bounceSubtle 3s ease-in-out infinite',
        'eject-tumble': 'tumble 5s linear forwards',
        'typewriter': 'typewriter 2s steps(40, end) forwards',
        'fade-in': 'fadeIn 1s ease-in forwards',
        'pop-out': 'popOut 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
export default config;

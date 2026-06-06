import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#ecfff3",
          100: "#d4ffe6",
          200: "#a7ffc9",
          300: "#67ffad",
          400: "#35ff8f",
          500: "#12e56e",
          600: "#07bb57",
          700: "#079247",
          800: "#0a733c",
          900: "#075d32"
        }
      },
      boxShadow: {
        glass: "0 24px 80px rgba(0,0,0,.38)"
      },
      backdropBlur: {
        xs: "2px"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        drift: {
          "0%": { transform: "translateX(-2%) translateY(0)" },
          "50%": { transform: "translateX(2%) translateY(-1%)" },
          "100%": { transform: "translateX(-2%) translateY(0)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" }
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        drift: "drift 12s ease-in-out infinite",
        pulseGlow: "pulseGlow 4s ease-in-out infinite",
        spinSlow: "spinSlow 24s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;

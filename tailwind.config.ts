import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        medical: {
          navy: "#0F1B3C",
          midnight: "#1A2847",
          dark: "#242E48",
          slate: "#3A4557",
          light: "#E8EAEF",
          accent: "#0EA5E9",
          "accent-dark": "#0284C7",
          success: "#10B981",
          warning: "#F59E0B",
          error: "#EF4444",
        },
      },
      backgroundImage: {
        "gradient-medical":
          "linear-gradient(135deg, #0F1B3C 0%, #1A2847 100%)",
        "gradient-accent":
          "linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)",
      },
      boxShadow: {
        medical:
          "0 10px 30px rgba(15, 27, 60, 0.15), 0 4px 12px rgba(0, 0, 0, 0.08)",
        "medical-lg":
          "0 20px 50px rgba(15, 27, 60, 0.2), 0 8px 24px rgba(0, 0, 0, 0.12)",
        "medical-sm": "0 4px 12px rgba(15, 27, 60, 0.1)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "shimmer": "shimmer 2s infinite",
        "float": "float 3s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
}

export default config

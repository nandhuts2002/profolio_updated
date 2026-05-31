/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: "#030303",
          card: "rgba(10, 10, 12, 0.65)",
          border: "rgba(255, 255, 255, 0.06)",
          borderGlow: "rgba(0, 240, 255, 0.2)",
          text: "#f1f5f9",
          textMuted: "#94a3b8",
          accent: "#00f0ff",
          accentBlue: "#3b82f6",
          darkAccent: "rgba(0, 240, 255, 0.08)"
        }
      },
      fontFamily: {
        sans: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      animation: {
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { opacity: '0.8', filter: 'drop-shadow(0 0 5px rgba(0, 240, 255, 0.4))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 15px rgba(0, 240, 255, 0.7))' }
        }
      }
    },
  },
  plugins: [],
}

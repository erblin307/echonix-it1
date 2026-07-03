import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        echonix: {
          black: "#07111f",
          navy: "#0f172a",
          blue: "#2563eb",
          cyan: "#22d3ee",
          violet: "#8b5cf6"
        }
      },
      fontFamily: {
        display: ["Space Grotesk", "Sora", "Manrope", "Inter", "Segoe UI", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 42px rgba(34, 211, 238, 0.22)",
        panel: "0 28px 90px rgba(0, 0, 0, 0.42)"
      }
    }
  },
  plugins: []
};

export default config;

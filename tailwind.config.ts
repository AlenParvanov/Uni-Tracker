import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0b0d12",
        panel: "#13161d",
        panel2: "#1a1e27",
        border: "#262b36",
        muted: "#8a93a3",
        text: "#e6e9ef",
        accent: "#7c8cff",
        ok: "#34d399",
        warn: "#fbbf24",
        bad: "#f87171",
        info: "#60a5fa",
      },
      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Inter",
          "Roboto",
          "sans-serif",
        ],
      },
      borderRadius: {
        xl: "0.85rem",
        "2xl": "1.1rem",
      },
    },
  },
  plugins: [],
};
export default config;

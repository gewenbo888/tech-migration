import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg:        "#080a14",
        "bg-2":    "#0b0e1a",
        surface:   "#11142a",
        "surface-2": "#181d36",
        line:      "#1f2440",
        "line-2":  "#2a3055",
        text:      "#f0ecdf",
        "text-2":  "#d8d2bf",
        muted:     "#9a9ab0",
        dim:       "#62647b",
        gold:      "#e4b56f",
        "gold-2":  "#f4cf95",
        cyan:      "#67d4ec",
        "cyan-2":  "#9be4f3",
        crimson:   "#e07a6e",
        violet:    "#a98ce0",
        sage:      "#a4c9a4",
      },
      fontFamily: {
        display: ['"Fraunces"', '"Noto Serif SC"', "Georgia", "serif"],
        body:    ['"Manrope"', '"Noto Sans SC"', "system-ui", "sans-serif"],
        mono:    ['"JetBrains Mono"', '"SF Mono"', "Menlo", "monospace"],
        zhDisplay: ['"Noto Serif SC"', "Georgia", "serif"],
        zh:        ['"Noto Sans SC"', '"Noto Serif SC"', "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.025em",
      },
      animation: {
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
        "trade-flow": "tradeFlow 6s linear infinite",
        "twinkle":    "twinkle 5s ease-in-out infinite",
      },
      keyframes: {
        pulseSoft: { "0%, 100%": { opacity: ".5" }, "50%": { opacity: "1" } },
        tradeFlow: {
          "0%":   { strokeDashoffset: "100" },
          "100%": { strokeDashoffset: "0" },
        },
        twinkle: {
          "0%, 100%": { opacity: ".6", transform: "scale(1)" },
          "50%":      { opacity: "1",  transform: "scale(1.15)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

export default {
  content: ["./pages/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      screens: {
        ...defaultTheme.screens,
        mobile: { max: "820px" },
        pc: { min: "821px" },
      },
      colors: {
        neo: {
          cream: "#fef9e7",
          yellow: "#ffed4e",
          lime: "#c9ff4f",
          pink: "#ff6b6b",
          blue: "#4ecdc4",
          black: "#1a1a1a",
        },
      },
      boxShadow: {
        "neo-sm": "4px 4px 0 #1a1a1a",
        "neo-md": "6px 6px 0 #1a1a1a",
        "neo-lg": "8px 8px 0 #1a1a1a",
      },
    },
  },
  plugins: [],
} satisfies Config;

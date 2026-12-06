import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#FAF8F5",
          secondary: "#F4F1EA",
          tertiary: "#EDE9E3",
        },
        text: {
          primary: "#2B2D2F",
          secondary: "#5A5F63",
          tertiary: "#8C9196",
          inverse: "#FAF8F5",
        },
        accent: {
          primary: "#3E5C58",
          hover: "#C86D51",
          active: "#2E4A46",
        },
        border: {
          default: "#E2DED6",
          strong: "#C8C4BC",
        },
        success: "#4A7C59",
        sold: "#8C7A6B",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      spacing: {
        1: "4px",
        2: "8px",
        3: "12px",
        4: "16px",
        5: "24px",
        6: "32px",
        7: "40px",
        8: "48px",
        9: "64px",
        10: "80px",
        11: "96px",
        12: "128px",
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        full: "9999px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(43,45,47,0.06)",
        md: "0 4px 12px rgba(43,45,47,0.08)",
        lg: "0 8px 24px rgba(43,45,47,0.12)",
        focus: "0 0 0 2px #FAF8F5, 0 0 0 4px #3E5C58",
      },
      maxWidth: {
        "content": "1024px",
        "content-wide": "1280px",
      },
      transitionTimingFunction: {
        "smooth": "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        "panel": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      animation: {
        "fade-in": "fade-in 400ms ease-out forwards",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

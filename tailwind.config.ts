import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}", 
  ],
  theme: {
    extend: {
      colors: {
        moplay: {
          bg: "#05050A",
          card: "#0F1016",
          gold: "#FFC800",
          goldHover: "#E6B400",
          text: "#E2E2E2",
          muted: "#888888",
        },
      },
    },
  },
  plugins: [],
};
export default config;
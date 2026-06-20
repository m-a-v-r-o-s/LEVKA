import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Levká Dental Studio — clinical-spa palette
        bone: "#FBFAF7", // warm white background
        ink: "#1B1F22", // near-black text
        petrol: {
          DEFAULT: "#134E4A", // deep clinical teal (primary)
          dark: "#0D3B38",
          soft: "#DCEBE7", // mint fill
        },
        gold: "#B08D57", // brushed gold accent (used sparingly)
        sand: "#E7DDCB",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: { container: "1180px" },
    },
  },
  plugins: [],
};
export default config;

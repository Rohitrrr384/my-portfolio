/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "SFMono-Regular", "Consolas", "monospace"],
      },
      colors: {
        ink: "#080b10",
        paper: "#f5f7fb",
        night: "#0b1020",
        panel: "#121a2c",
        line: "#263247",
        moss: "#2d6a4f",
        flame: "#ff6b35",
        aqua: "#00a6a6",
        lemon: "#ffd166",
        berry: "#7b2cbf",
      },
      boxShadow: {
        sharp: "8px 8px 0 #111315",
        soft: "0 24px 80px rgba(17, 19, 21, 0.16)",
      },
      keyframes: {
        blink: {
          "0%, 45%": { opacity: "1" },
          "46%, 100%": { opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      animation: {
        blink: "blink 1s steps(1) infinite",
        float: "float 6s ease-in-out infinite",
        scan: "scan 5s linear infinite",
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
const CJK = ['"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', '"Noto Sans SC"'];

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", ...CJK, "system-ui", "sans-serif"],
        display: ['"Space Grotesk"', "Inter", ...CJK, "system-ui", "sans-serif"],
        maoti: ["Maoti", "serif"],
      },
      colors: {
        ink: {
          950: "#09090b",
          900: "#111113",
          800: "#1a1a1d",
        },
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both",
      },
    },
  },
  plugins: [],
};

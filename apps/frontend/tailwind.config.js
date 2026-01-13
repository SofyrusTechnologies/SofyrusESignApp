/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./index.html"],
  theme: {
    extend: {}
  },
  plugins: [require("daisyui")],
  daisyui: {
   themes: true,
    themes: [
      "light",
      {
        accreprocss: {
          primary: "blue",
          "primary-content": "#FFFFFF",
          secondary: "#96d0d8",
          "secondary-content": "#FFFFFF",
          accent: "#E10032",
          "accent-content": "#ffd8d5",
          neutral: "#c1ccdb",
          "neutral-content": "#111312",
          "base-100": "#ffffff",
          "base-200": "#dedede",
          "base-300": "#bebebe",
          "base-content": "#161616",
          info: "#00b6ff",
          "info-content": "#f5f5f4",
          success: "#00a96e",
          "success-content": "#f5f5f4",
          warning: "#ffbe00",
          "warning-content": "#ccd9e8",
          error: "#ffa1a7",
          "error-content": "#16090a",
          "--rounded-btn": "1.9rem",
          "--tab-border": "2px",
          "--tab-radius": "0.7rem"
        }
      }
    ],
    prefix: "op-"
  }
};
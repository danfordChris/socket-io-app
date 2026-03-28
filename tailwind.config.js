/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#075E54",
        "primary-light": "#128C7E",
        "primary-dark": "#054D44",
        "bubble-sent": "#DCF8C6",
        "bubble-sent-dark": "#005C4B",
        "bubble-received": "#FFFFFF",
        "bubble-received-dark": "#1F2C33",
        "chat-bg": "#ECE5DD",
        "chat-bg-dark": "#0B141A",
        "header-bg": "#075E54",
        "unread-badge": "#25D366",
      },
    },
  },
  plugins: [],
};
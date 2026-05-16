/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172033",
        paper: "#f8f4ec",
        copper: "#b75d2a",
        pine: "#28635c",
        imperial: "#3f4f91",
        berry: "#8b2f58"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(23, 32, 51, 0.10)"
      }
    }
  },
  plugins: []
};

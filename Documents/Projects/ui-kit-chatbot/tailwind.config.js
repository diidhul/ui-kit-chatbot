/** @type {import('tailwindcss').Config} */
import defaultTheme from "tailwindcss/defaultTheme";

export default {
  // ✅ Penting: Pastikan path ini benar
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Roboto", ...defaultTheme.fontFamily.sans],
      },
      // Blok colors kustom Anda (JIKA ingin diimplementasikan lagi via config)
      // Jika Anda tetap menggunakan CSS Variables di index.css, biarkan blok ini kosong
    },
  },
  plugins: [],
};

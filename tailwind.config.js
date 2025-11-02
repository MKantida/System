/**../mat_system/tailwind.config.js**/
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],  // เพิ่มตรงนี้
  // (อันนี้ optional ถ้าอยากปรับธีมของ DaisyUI)
  daisyui: {
    themes: ["light", "dark"], // หรือสร้าง custom theme
  },
}

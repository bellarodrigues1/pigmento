import path from "node:path"

export default {
  plugins: {
    // caminho absoluto: funciona mesmo se o Vite for iniciado de outra pasta
    tailwindcss: { config: path.join(import.meta.dirname, "tailwind.config.js") },
    autoprefixer: {},
  },
}

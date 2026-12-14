import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Paleta neutra (Slate / Zinc para contraste limpio y descanso visual)
          navy: "#1E293B",        // Slate 800: texto principal de alto contraste pero no negro puro
          muted: "#64748B",       // Slate 500: subtítulos, fechas y notas secundarias
          surface: "#F8FAFC",     // Slate 50: fondo general de la aplicación
          soft: "#F1F5F9",        // Slate 100: contenedores secundarios y hover suaves
          card: "#FFFFFF",        // Blanco puro para elevación de tarjetas
          dark: "#0F172A",        // Slate 900: fondo oscuro mate para Header, Hero y Footer

          // Acentos (Sky / Blue suavizados)
          accent: "#38BDF8",      // Sky 400: badges, bordes y resaltados sutiles
          accentHover: "#0284C7", // Sky 600: interacción en hover
          blue: "#3B82F6",        // Blue 500: azul medio, más cálido que el 600 previo
          indigo: "#334155",      // Slate 700: todo mate en lugar de azul eléctrico
          cyan: "#0EA5E9",        // Sky 500 para detalles tecnológicos
          emerald: "#10B981",     // Verde suavizado para acentos
          whatsapp: "#25D366",    // Verde oficial de WhatsApp
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        // Sombras atenuadas con menor opacidad para evitar el efecto de neón
        soft: "0 10px 30px -5px rgba(0, 0, 0, 0.03), 0 4px 12px -2px rgba(0, 0, 0, 0.015)",
        card: "0 14px 34px -10px rgba(15, 23, 42, 0.05), 0 2px 10px -2px rgba(15, 23, 42, 0.02)",
        bento: "0 20px 45px -15px rgba(14, 165, 233, 0.05), inset 0 1px 1px 0 rgba(255, 255, 255, 0.8)",
        glow: "0 0 35px -10px rgba(14, 165, 233, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
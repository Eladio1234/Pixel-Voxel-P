"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Search, ArrowRight, Sparkles } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getWhatsAppUrl } from "@/lib/whatsapp";

interface HeroProps {
  onSearch?: (query: string) => void;
}

interface SlideItem {
  id: string;
  badge: string;
  title: string;
  highlight: string;
  description: string;
  image: string;
  filterTerm: string;
}

const slides: SlideItem[] = [
  {
    id: "impresion-3d",
    badge: "Fabricación Aditiva 3D",
    title: "Impresión 3D temática y calados",
    highlight: "Papel picado y figuras en filamento PLA",
    description: "Figuras caladas de anime, piezas a medida por encargo y decoración resistente en PLA.",
    image: "/images/taller/papel-picado-onepiece.jpg",
    filterTerm: "Impresión 3D",
  },
  {
    id: "corte-laser",
    badge: "Grabado & Corte Láser",
    title: "Corte y grabado en madera y acrílico",
    highlight: "Fotograbado metálico de alta resolución",
    description: "Placas conmemorativas, reconocimientos y acabados de alta precisión fabricados en Salamanca.",
    image: "/images/taller/shinobu-fotograbado.jpg",
    filterTerm: "Grabado Láser",
  },
  {
    id: "sublimacion",
    badge: "Sublimación Full Color",
    title: "Tazas cerámicas, mágicas y de colección",
    highlight: "Termos y cilindros personalizados",
    description: "Impresión fotográfica de alta duración para regalos corporativos y recuerdos especiales.",
    image: "/images/taller/taza-abuelitos.jpg",
    filterTerm: "Tazas",
  },
  {
    id: "textil-vinil",
    badge: "Textiles & Vinil",
    title: "Grabado láser directo en prendas de tela",
    highlight: "Playeras personalizadas y corte de vinil",
    description: "Personalización textil innovadora con quemado láser directo y corte de vinil adhesivo.",
    image: "/images/taller/playera-grabado-laser.jpg",
    filterTerm: "Textil",
  },
  {
    id: "llaveros-madera",
    badge: "Madera & Piel",
    title: "Llaveros artesanales grabados en madera",
    highlight: "Correas de piel sintética y placas ID",
    description: "Corte de madera noble con grabado detallado y accesorios metálicos duraderos.",
    image: "/images/taller/llavero-enrique.jpg",
    filterTerm: "Llaveros",
  },
];

export default function Hero({ onSearch }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (onSearch) {
      onSearch(query);
    }
  };

  const handleQuickFilter = (category: string) => {
    setSearchQuery(category);
    if (onSearch) {
      onSearch(category);
    }
    const element = document.getElementById("catalogo");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const current = slides[currentSlide];

  return (
    <section
      id="inicio"
      className="relative w-full min-h-screen h-screen overflow-hidden bg-slate-950 flex flex-col justify-center items-center pt-20 sm:pt-24 pb-12"
    >
      {/* Carrusel de Fondo */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority={index === 0}
            className="object-cover scale-105 transition-transform duration-10000 brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/75 to-slate-950/60" />
        </div>
      ))}

      {/* Contenido Principal Centrado */}
      <div className="relative z-20 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center my-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 backdrop-blur-md mb-5 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-sky-400" />
          <span className="text-xs font-semibold tracking-wide text-slate-200">
            {current.badge}
          </span>
        </div>

        {/* Título Principal (1 línea para title y 1 línea para highlight) */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight w-full">
          <span className="block md:whitespace-nowrap">{current.title}</span>
          <span className="block mt-1 sm:mt-2 text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-sky-400 to-indigo-300 md:whitespace-nowrap">
            {current.highlight}
          </span>
        </h1>

        {/* Descripción */}
        <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
          {current.description}
        </p>

        {/* Buscador */}
        <div className="mt-7 max-w-xl w-full">
          <div className="relative flex items-center bg-slate-800/70 backdrop-blur-md rounded-xl border border-slate-700/80 p-1.5 focus-within:border-sky-400/80 focus-within:ring-2 focus-within:ring-sky-400/20 transition-all shadow-lg">
            <div className="pl-3 pr-2 text-slate-400">
              <Search className="w-4 h-4 text-sky-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Buscar técnica o producto (madera, 3D, tazas)..."
              className="w-full bg-transparent py-2 px-1 text-sm text-white placeholder:text-slate-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleQuickFilter("")}
                className="text-xs text-slate-400 hover:text-white px-2 py-1"
              >
                Limpiar
              </button>
            )}
            <a
              href="#catalogo"
              className="hidden sm:inline-flex items-center bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-xs font-semibold transition-all shrink-0"
            >
              Explorar
            </a>
          </div>

          {/* Filtros Rápidos */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-xs text-slate-400">
            <span className="font-medium text-slate-400">Filtros:</span>
            {["Llaveros", "Tazas", "Grabado Láser", "Impresión 3D", "Textil"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleQuickFilter(cat)}
                className="px-2.5 py-1 rounded-md bg-slate-800/60 border border-slate-700/60 text-slate-300 hover:border-sky-400 hover:text-sky-300 backdrop-blur-xs transition-all text-[11px]"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Botones de Acción */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
          <a
            href="#catalogo"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 border border-slate-700/80 backdrop-blur-sm px-5 py-3.5 rounded-xl text-sm font-medium transition-all"
          >
            <span>Ver catálogo completo</span>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </a>
        </div>
      </div>

      {/* Flechas Laterales */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Anterior"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-slate-800/50 hover:bg-slate-700/80 text-slate-300 border border-slate-700/50 flex items-center justify-center backdrop-blur-sm transition-all"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Siguiente"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-slate-800/50 hover:bg-slate-700/80 text-slate-300 border border-slate-700/50 flex items-center justify-center backdrop-blur-sm transition-all"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Puntos Indicadores */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/70 border border-slate-800/80 backdrop-blur-sm">
        {slides.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Ir a diapositiva ${idx + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === currentSlide ? "w-6 bg-sky-400" : "w-2 bg-slate-600 hover:bg-slate-500"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
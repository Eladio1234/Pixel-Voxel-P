"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export interface CategoryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  badgeText: string;
  badgeBg: string;
  whatsappMessage: string;
}

export const categories: CategoryItem[] = [
  {
    id: "sublimacion",
    title: "Sublimación de Tazas y Termos",
    subtitle: "Tazas cerámicas, mágicas, termos y recuerdos fotográficos en Salamanca.",
    image: "/images/taller/taza-abuelitos.jpg",
    badgeText: "Sublimación Full Color",
    badgeBg: "bg-sky-700/90 text-white",
    whatsappMessage: "¡Hola Pixel & Voxel! Me gustaría cotizar tazas sublimadas o termos personalizados.",
  },
  {
    id: "grabado-laser",
    title: "Grabado y Fotograbado Láser",
    subtitle: "Placas metálicas, madera fina, acrílico y fotograbados de alta resolución.",
    image: "/images/taller/shinobu-fotograbado.jpg",
    badgeText: "Corte y Grabado Láser",
    badgeBg: "bg-slate-800 text-slate-100 border border-slate-700",
    whatsappMessage: "¡Hola Pixel & Voxel! Quiero cotizar un trabajo en grabado láser o fotograbado.",
  },
  {
    id: "impresion-3d",
    title: "Impresión 3D Temática",
    subtitle: "Papel picado en filamento, figuras decorativas, anime y piezas por encargo.",
    image: "/images/taller/papel-picado-onepiece.jpg",
    badgeText: "Filamento 3D",
    badgeBg: "bg-amber-700/90 text-white",
    whatsappMessage: "¡Hola Pixel & Voxel! Me interesa cotizar una pieza en impresión 3D.",
  },
  {
    id: "llaveros-accesorios",
    title: "Llaveros de Madera y Placas ID",
    subtitle: "Llaveros artesanales en madera con correa de piel y placas para mascotas.",
    image: "/images/taller/llavero-enrique.jpg",
    badgeText: "Madera & Piel",
    badgeBg: "bg-emerald-800/90 text-white",
    whatsappMessage: "¡Hola Pixel & Voxel! Quisiera cotizar llaveros de madera o placas para mascota.",
  },
  {
    id: "textil-vinil",
    title: "Textiles y Vinil Personalizado",
    subtitle: "Grabado láser directo en prendas, playeras con diseño y corte de vinil.",
    image: "/images/taller/playera-grabado-laser.jpg",
    badgeText: "Textil & Vinil",
    badgeBg: "bg-indigo-800/90 text-white",
    whatsappMessage: "¡Hola Pixel & Voxel! Quiero cotizar playeras o corte de vinil adhesivo.",
  },
  {
    id: "papeleria-eventos",
    title: "Papelería Social y Recuerdos",
    subtitle: "Veladoras personalizadas para fechas especiales, letreros y recuerdos festivos.",
    image: "/images/taller/veladora-dia-muertos.jpg",
    badgeText: "Eventos & Recuerdos",
    badgeBg: "bg-rose-800/90 text-white",
    whatsappMessage: "¡Hola Pixel & Voxel! Me interesa cotizar recuerdos o veladoras personalizadas.",
  },
];

interface CategoryGridProps {
  filterQuery?: string;
}

export default function CategoryGrid({ filterQuery = "" }: CategoryGridProps) {
  const filteredCategories = categories.filter((cat) => {
    if (!filterQuery) return true;
    const q = filterQuery.toLowerCase();
    return cat.title.toLowerCase().includes(q) || cat.subtitle.toLowerCase().includes(q);
  });

  return (
    <section id="catalogo" className="py-16 sm:py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
            Servicios y técnicas del taller
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-500">
            Cada trabajo se realiza con equipo de grabado, corte e impresión propio, cuidando acabados limpios y materiales duraderos.
          </p>
        </div>

        {filteredCategories.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200">
            <p className="text-slate-500 text-base">No encontramos resultados para tu búsqueda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredCategories.map((cat) => (
              <a
                key={cat.id}
                href={getWhatsAppUrl(cat.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative rounded-2xl p-5 bg-white border border-slate-200/90 hover:border-slate-300 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
              >
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 mb-5">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-semibold shadow-xs ${cat.badgeBg}`}>
                      {cat.badgeText}
                    </span>
                  </div>
                </div>

                <div className="flex items-end justify-between gap-3 mt-auto">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 group-hover:text-sky-600 transition-colors">
                      {cat.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500 leading-relaxed">
                      {cat.subtitle}
                    </p>
                  </div>

                  <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 group-hover:bg-slate-800 group-hover:text-white group-hover:border-slate-800 transition-all shrink-0">
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
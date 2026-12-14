"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, X } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getWhatsAppUrl } from "@/lib/whatsapp";

interface Product {
  id: string;
  name: string;
  price: string;
  unit: string;
  image: string;
  tag: string;
  whatsappMessage: string;
}

const products: Product[] = [
  {
    id: "llavero-madera-piel",
    name: "Llavero de madera grabado con correa de piel",
    price: "$50",
    unit: "MXN",
    image: "/images/taller/llavero-enrique.jpg",
    tag: "Grabado Láser",
    whatsappMessage: "¡Hola Pixel & Voxel! Me gustaría cotizar llaveros de madera grabados con piel.",
  },
  {
    id: "taza-sublimada",
    name: "Taza de cerámica personalizada full color",
    price: "$120",
    unit: "MXN",
    image: "/images/taller/taza-abuelitos.jpg",
    tag: "Sublimación",
    whatsappMessage: "¡Hola Pixel & Voxel! Me interesa cotizar tazas personalizadas con diseño o foto.",
  },
  {
    id: "placa-mascota",
    name: "Placa metálica grabada para mascota",
    price: "$85",
    unit: "MXN",
    image: "/images/taller/placa-lisa.jpg",
    tag: "Grabado Láser",
    whatsappMessage: "¡Hola Pixel & Voxel! Quiero cotizar una placa metálica personalizada para mi mascota.",
  },
  {
    id: "papel-picado-3d",
    name: "Papel picado temático en filamento 3D",
    price: "$65",
    unit: "MXN",
    image: "/images/taller/papel-picado-onepiece.jpg",
    tag: "Impresión 3D",
    whatsappMessage: "¡Hola Pixel & Voxel! Me interesa cotizar papel picado en filamento 3D para decoración.",
  },
];

export default function PopularProducts() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState("1");
  const [customNote, setCustomNote] = useState("");

  const handleOpenQuote = (product: Product) => {
    setSelectedProduct(product);
    setQuantity("1");
    setCustomNote("");
  };

  const handleSendCustomQuote = () => {
    if (!selectedProduct) return;
    const msg = `¡Hola Pixel & Voxel! Me interesa cotizar: ${selectedProduct.name} (${selectedProduct.price} ${selectedProduct.unit}). Cantidad aproximada: ${quantity} pieza(s). Detalle de mi idea: ${customNote || "Sin detalle adicional aún"}.`;
    window.open(getWhatsAppUrl(msg), "_blank");
    setSelectedProduct(null);
  };

  return (
    <section id="destacados" className="py-16 sm:py-20 bg-slate-50/70 relative border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
            Artículos más pedidos en el taller
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-500">
            Piezas terminadas listas para personalizar con tu nombre, logo corporativo o diseño especial.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-slate-100 mb-4">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/90 text-slate-700 shadow-xs border border-slate-200/80">
                      {item.tag}
                    </span>
                  </div>
                </div>

                <h3 className="text-base font-bold text-slate-800 leading-snug group-hover:text-sky-600 transition-colors">
                  {item.name}
                </h3>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block font-medium">Desde</span>
                  <div className="text-lg font-black text-slate-800">
                    {item.price}{" "}
                    <span className="text-xs font-semibold text-slate-400">{item.unit}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenQuote(item)}
                  className="w-9 h-9 rounded-full bg-slate-800 text-white flex items-center justify-center hover:bg-sky-600 hover:scale-105 active:scale-95 transition-all shadow-xs"
                  aria-label={`Cotizar ${item.name}`}
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de Cotización */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 relative animate-in fade-in duration-200">
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-5">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <span className="text-xs font-bold text-sky-600 uppercase tracking-wide">
                  Cotización Rápida
                </span>
                <h4 className="text-base font-bold text-slate-800 leading-tight">
                  {selectedProduct.name}
                </h4>
                <p className="text-xs font-semibold text-slate-500 mt-0.5">
                  Desde {selectedProduct.price} {selectedProduct.unit}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  ¿Cuántas piezas necesitas aproximadamente?
                </label>
                <div className="flex items-center gap-2">
                  {["1", "5", "10", "25", "50+"].map((qty) => (
                    <button
                      key={qty}
                      type="button"
                      onClick={() => setQuantity(qty)}
                      className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-all ${
                        quantity === qty
                          ? "bg-slate-800 text-white border-slate-800 shadow-xs"
                          : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      {qty}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  ¿Qué nombre, diseño o detalle te gustaría incluir? (Opcional)
                </label>
                <textarea
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Ej: Nombre para grabado, color específico o logo de negocio..."
                  rows={3}
                  className="w-full text-sm rounded-xl border border-slate-200 p-3 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 focus:border-sky-400"
                />
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleSendCustomQuote}
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold py-3.5 rounded-xl shadow-md transition-all hover:scale-[1.01]"
                >
                  <WhatsAppIcon className="w-5 h-5 fill-current" />
                  <span>Enviar a WhatsApp para cotizar</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="w-full text-xs font-medium text-slate-400 hover:text-slate-600 py-1.5"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
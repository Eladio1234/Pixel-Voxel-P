"use client";

import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export default function WhatsAppFloat() {
  return (
    <aside aria-label="Contacto directo por WhatsApp">
      <a
        href={getWhatsAppUrl("¡Hola Pixel & Voxel! Me gustaría cotizar un pedido.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir chat de WhatsApp para cotizar"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white px-4 py-3 sm:px-5 sm:py-3.5 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 font-bold text-sm tracking-wide border border-white/20"
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0 fill-current" />
        <span className="hidden sm:inline">Cotizar por WhatsApp</span>
      </a>
    </aside>
  );
}
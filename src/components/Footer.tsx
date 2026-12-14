"use client";

import { Box, Phone, MapPin, Instagram, Facebook } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import {
  PHONE_MAIN_DISPLAY,
  PHONE_SECONDARY_DISPLAY,
  WHATSAPP_MAIN,
  WHATSAPP_SECONDARY,
  getWhatsAppUrl,
} from "@/lib/whatsapp";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacto" className="bg-slate-950 text-slate-400 border-t border-slate-800/80 pt-16 pb-14 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          <div className="md:col-span-6 space-y-4">
            <a
              href="#inicio"
              className="inline-flex items-center gap-2.5 text-white font-extrabold text-2xl tracking-tight"
            >
              <span className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                <Box className="w-5 h-5 text-sky-400" />
              </span>
              <span>
                Pixel <span className="text-sky-400 font-medium">&amp;</span> Voxel
              </span>
            </a>

            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Taller de diseño y fabricación personalizada: sublimación, grabado láser, impresión 3D, corte de vinil y papelería para eventos, regalos y marcas en Salamanca, Guanajuato.
            </p>

            <div className="space-y-2 text-sm pt-2">
              <div className="flex items-center gap-2.5 text-slate-300">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>
                  WhatsApp y llamadas:{" "}
                  <a href={`tel:${WHATSAPP_MAIN}`} className="hover:text-white transition-colors underline decoration-slate-700">
                    {PHONE_MAIN_DISPLAY}
                  </a>{" "}
                  /{" "}
                  <a href={`tel:${WHATSAPP_SECONDARY}`} className="hover:text-white transition-colors underline decoration-slate-700">
                    {PHONE_SECONDARY_DISPLAY}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Salamanca, Guanajuato (Entregas locales y envíos)</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-slate-200 font-bold text-xs tracking-wider uppercase mb-4">
              Navegación
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#inicio" className="hover:text-white transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#catalogo" className="hover:text-white transition-colors">
                  Categorías y Servicios
                </a>
              </li>
              <li>
                <a href="#destacados" className="hover:text-white transition-colors">
                  Productos Populares
                </a>
              </li>
              <li>
                <a href="#proceso" className="hover:text-white transition-colors">
                  Cómo Trabajamos
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h4 className="text-slate-200 font-bold text-xs tracking-wider uppercase">
              Contacto y Redes
            </h4>
            <div className="flex items-center gap-3">
              <a
                href={getWhatsAppUrl("¡Hola Pixel & Voxel! Los contacto desde su página web.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-[#25D366] hover:border-[#25D366]/40 hover:scale-105 transition-all"
                aria-label="WhatsApp Pixel & Voxel"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-sky-400 hover:border-sky-500/40 hover:scale-105 transition-all"
                aria-label="Facebook Pixel & Voxel"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-pink-400 hover:border-pink-500/40 hover:scale-105 transition-all"
                aria-label="Instagram Pixel & Voxel"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>

            <p className="text-xs text-slate-400 leading-normal">
              Horario de atención: Lunes a Sábado de 9:00 am a 7:00 pm.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} Pixel &amp; Voxel. Hecho en Salamanca, Gto.</p>
          <p className="text-slate-500">
            Corte láser, sublimación e impresión 3D con muestra digital previa.
          </p>
        </div>
      </div>
    </footer>
  );
}
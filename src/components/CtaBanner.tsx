"use client";

import Image from "next/image";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export default function CtaBanner() {
  return (
    <section className="py-12 sm:py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 p-8 sm:p-12 lg:p-14 shadow-xl">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-sm aspect-[4/3] rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-md">
                <Image
                  src="/images/taller/tarjeta-estudio-acrilico.jpg"
                  alt="Tarjeta grabada en láser de Pixel & Voxel Creative Studio"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <div className="lg:col-span-7 text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                ¿Tienes un proyecto especial o fuera de lo común?
              </h2>

              <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
                Escríbenos directamente a WhatsApp. Si necesitas maquetas en 3D, regalos corporativos, reconocimientos o un detalle único para tu evento, lo cotizamos sin compromiso.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a
                  href={getWhatsAppUrl(
                    "¡Hola Pixel & Voxel! Tengo una idea para un proyecto personalizado y me gustaría saber si la pueden fabricar."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold px-8 py-4 rounded-xl text-base shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all"
                >
                  <WhatsAppIcon className="w-5 h-5 fill-current" />
                  <span>Platicar mi idea por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
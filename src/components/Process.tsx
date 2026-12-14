"use client";

import { CheckCircle2, FileEdit, MessageSquare, PackageCheck } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Cuéntanos tu idea",
    description:
      "Envíanos un mensaje por WhatsApp con tu diseño, fotografía de referencia o la temática que quieres.",
    icon: MessageSquare,
  },
  {
    step: "02",
    title: "Muestra digital previa",
    description:
      "Te enviamos presupuesto formal, tiempo de entrega y un montaje previo digital para que apruebes el acabado exacto.",
    icon: FileEdit,
  },
  {
    step: "03",
    title: "Fabricación en taller",
    description:
      "Con tu aprobación y anticipo, calibramos el láser, la impresora 3D o la plancha para cuidar colores y cortes.",
    icon: CheckCircle2,
  },
  {
    step: "04",
    title: "Entrega lista",
    description:
      "Te notificamos en cuanto quede empacado para coordinar tu entrega local en Salamanca o programar tu envío.",
    icon: PackageCheck,
  },
];

export default function Process() {
  return (
    <section id="proceso" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
            Cómo trabajamos cada pedido
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-500">
            Un proceso directo y transparente para que tu producto quede tal cual lo imaginaste.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="group relative rounded-2xl bg-slate-50/80 p-6 sm:p-7 border border-slate-200/80 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-sky-600 shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-2xl font-black text-slate-300 group-hover:text-sky-500/40 transition-colors">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-800 group-hover:text-sky-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
"use client";
/* @/components/AvisoTemporadaAlta.tsx */
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Trash2, Clock, MapPin } from "lucide-react";
import { TEMPORADA_ALTA } from "@/data/guia";

// true solo entre TEMPORADA_ALTA.desde y TEMPORADA_ALTA.hasta.
// Se evalúa en el navegador del visitante (no en el build), así que el cambio
// entra y sale solo, sin redeployar. También se actualiza si la página ya estaba abierta.
export function useTemporadaAlta() {
  const [activa, setActiva] = useState(false);

  useEffect(() => {
    const revisar = () => {
      const ahora = Date.now();
      setActiva(ahora >= TEMPORADA_ALTA.desde.getTime() && ahora < TEMPORADA_ALTA.hasta.getTime());
    };
    revisar();
    const timer = setInterval(revisar, 60_000);
    return () => clearInterval(timer);
  }, []);

  return activa;
}

export default function AvisoTemporadaAlta() {
  const activa = useTemporadaAlta();
  if (!activa) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100"
    >
      <div className="bg-zinc-900 px-6 py-4 text-white text-center">
        <p className="text-xs md:text-sm font-bold uppercase tracking-widest text-orange-200 mb-1">{TEMPORADA_ALTA.titulo}</p>
        <div className="flex items-center justify-center gap-4">
          <Trash2 size={32} className="shrink-0" />
          <h3 className="text-xl md:text-3xl font-black italic uppercase mb-0">Horarios de Recolección de Residuos</h3>
        </div>
      </div>

      <div className="p-6 md:p-10">
        <div className="bg-primary text-white rounded-2xl px-6 py-6 text-center">
          <p className="text-2xl md:text-4xl font-black uppercase italic leading-tight">{TEMPORADA_ALTA.dias}</p>
          <p className="mt-2 flex items-center justify-center gap-2 text-lg md:text-2xl font-bold">
            <Clock size={24} className="shrink-0" /> {TEMPORADA_ALTA.hora}
          </p>
        </div>

        <ul className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {TEMPORADA_ALTA.zonas.map((zona) => (
            <li key={zona} className="flex items-center gap-1 font-bold text-gray-700">
              <MapPin size={18} className="text-naranja shrink-0" /> {zona}
            </li>
          ))}
        </ul>

        <div className="mt-5 bg-red-50 p-5 rounded-2xl border-l-4 border-red-500 space-y-2 text-sm md:text-base text-red-800">
          {TEMPORADA_ALTA.recordatorios.map((texto) => (
            <p key={texto} className="font-semibold">{texto}</p>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

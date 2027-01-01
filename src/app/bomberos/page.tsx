"use client";
/* @/app/bomberos/page.tsx */
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft, Flame, Phone, Instagram, Facebook, MapPin,
  Mountain, HeartHandshake, Users, Siren, ShieldCheck
} from "lucide-react";

const CONTACTO = {
  emergencias: "3813398853",
  whatsapp: "5493815708652",
  whatsappLabel: "381 570-8652",
  instagram: "https://www.instagram.com/bomberos_voluntarios_raco/",
  facebook: "https://web.facebook.com/share/p/1BvhGfLeRb/"
};

const NUMEROS = [
  { valor: "2022", label: "Año de fundación", icon: Flame },
  { valor: "7", label: "Bomberos en actividad", icon: ShieldCheck },
  { valor: "13", label: "Aspirantes en formación", icon: Users },
  { valor: "3", label: "Localidades cubiertas", icon: MapPin }
];

const SERVICIOS = [
  { titulo: "Incendios Forestales", texto: "Combate de fuego en monte y pastizal, el desafío más frecuente de las yungas." },
  { titulo: "Rescate en Altura", texto: "Intervención en cerros, quebradas y senderos de difícil acceso." },
  { titulo: "Accidentes y Emergencias", texto: "Asistencia en siniestros viales y emergencias de la comunidad." },
  { titulo: "Prevención y Capacitación", texto: "Formación permanente junto a otras fuerzas y a los vecinos." }
];

const GALERIA = Array.from({ length: 16 }, (_, i) => `/img/bomberos/b${i + 1}.jpg`);

export default function Bomberos() {
  return (
    <main className="bg-background min-h-screen pb-20 font-sans selection:bg-rojo selection:text-white">

      {/* --- HEADER --- */}
      <header className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
        <div className="container mx-auto px-6 h-10 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-rojo font-bold hover:text-red-700 transition-colors">
            <ArrowLeft size={20} />
            Volver
          </Link>
          <h1 className="text-gray-800 font-black text-sm uppercase tracking-tighter text-right">Bomberos Voluntarios</h1>
        </div>
      </header>

      {/* --- HERO --- */}
      <section className="relative flex items-center justify-center overflow-hidden rounded-b-[3rem] border-b-8 border-rojo shadow-2xl py-20 md:py-28">
        <div className="absolute inset-0 z-0">
          <Image
            src="/img/bomberos/b15.jpg"
            alt="Bombero de Raco frente a un incendio forestal"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/55 z-10" />
        </div>

        <div className="container relative z-20 px-6 text-center text-white">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 bg-rojo text-white px-5 py-2 rounded-full font-bold shadow-lg mb-6 border border-white/20">
              <Mountain size={18} />
              CUARTEL DE MONTAÑA
            </div>
            <h2 className="text-3xl md:text-5xl font-black mb-4 leading-tight drop-shadow-lg">
              Bomberos Voluntarios de<br />
              <span className="text-naranja italic">Raco y Valle de San Javier</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-100 max-w-2xl mx-auto italic">
              &ldquo;Abnegación, sacrificio y desinterés.&rdquo;
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-6 space-y-6">

        {/* --- EMERGENCIAS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a href={`tel:${CONTACTO.emergencias}`} className="flex items-center gap-4 bg-rojo text-white p-5 rounded-3xl shadow-lg hover:bg-red-700 transition-colors">
            <div className="bg-white/20 p-3 rounded-2xl shrink-0">
              <Siren size={28} />
            </div>
            <div>
              <h3 className="font-black uppercase tracking-tight">Emergencias</h3>
              <p className="text-xl font-black tracking-wider">381 339-8853</p>
            </div>
          </a>
          <a href={`https://wa.me/${CONTACTO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-white p-5 rounded-3xl shadow-lg border-b-4 border-green-500 hover:bg-gray-50 transition-colors">
            <div className="bg-green-100 text-green-600 p-3 rounded-2xl shrink-0">
              <Phone size={28} />
            </div>
            <div>
              <h3 className="font-black uppercase tracking-tight text-gray-800">WhatsApp del Cuartel</h3>
              <p className="text-xl font-black tracking-wider text-green-600">{CONTACTO.whatsappLabel}</p>
            </div>
          </a>
        </div>

        {/* --- QUIÉNES SOMOS --- */}
        <section className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl border-l-8 border-rojo">
          <h3 className="text-2xl md:text-3xl font-black text-gray-800 italic uppercase mb-5">Quiénes somos</h3>
          <div className="space-y-4 text-gray-600 font-medium leading-relaxed">
            <p>
              Nacimos en el año <strong className="text-gray-800">2022</strong>, en el corazón de las yungas tucumanas,
              con un sueño claro y una vocación inquebrantable: <strong className="text-rojo">servir</strong>.
            </p>
            <p>
              Somos un cuartel joven, de montaña, forjado en el sacrificio y en el amor por nuestra tierra.
              Hombres y mujeres <strong className="text-gray-800">nacidos y criados en esta comunidad</strong>,
              formados para responder ante incendios forestales, rescates en altura, accidentes y
              emergencias en terrenos de difícil acceso.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {NUMEROS.map((n) => {
              const Icon = n.icon;
              return (
                <div key={n.label} className="bg-background p-5 rounded-3xl border border-gray-100 text-center">
                  <Icon className="mx-auto text-rojo mb-2" size={24} />
                  <p className="text-3xl font-black text-gray-800">{n.valor}</p>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-tight leading-tight mt-1">{n.label}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* --- QUÉ HACEMOS --- */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 px-2 mb-2">
            <Flame className="text-rojo" size={28} />
            <h3 className="text-xl font-black text-gray-800 italic uppercase">Qué hacemos</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SERVICIOS.map((s) => (
              <div key={s.titulo} className="bg-white p-6 rounded-3xl shadow-md border-t-4 border-naranja">
                <h4 className="font-black text-naranja uppercase italic mb-2">{s.titulo}</h4>
                <p className="text-sm text-gray-600">{s.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --- JURISDICCIÓN --- */}
        <section className="bg-primary text-white p-8 rounded-[2.5rem] shadow-xl">
          <div className="flex items-center gap-3 mb-3">
            <MapPin size={26} />
            <h3 className="text-xl font-black italic uppercase">Nuestra jurisdicción</h3>
          </div>
          <p className="text-green-50 font-medium">
            Estamos al servicio de toda la comunidad de <strong>Raco</strong>, <strong>El Siambón</strong> y
            <strong> Valle de San Javier</strong>.
          </p>
        </section>

        {/* --- SUMATE --- */}
        <section className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl border-l-8 border-naranja">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-orange-100 text-naranja p-3 rounded-2xl">
              <HeartHandshake size={32} />
            </div>
            <h3 className="text-2xl font-black text-gray-800 italic uppercase">Sumate al cuartel</h3>
          </div>
          <p className="text-gray-600 font-medium mb-6">
            Seguimos convocando aspirantes. Si tenés la vocación de ayudar, comunicate con nosotros
            e iniciá tu formación como bombero voluntario.
          </p>
          <a
            href={`https://wa.me/${CONTACTO.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-naranja hover:bg-orange-600 text-white rounded-2xl font-bold transition-all shadow-lg hover:-translate-y-1 border-b-4 border-orange-700"
          >
            <Phone size={20} />
            Quiero ser aspirante
          </a>
        </section>

        {/* --- GALERÍA --- */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 px-2 mb-2">
            <Mountain className="text-rojo" size={28} />
            <h3 className="text-xl font-black text-gray-800 italic uppercase">El cuartel en acción</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {GALERIA.map((src) => (
              <a
                key={src}
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-square rounded-2xl overflow-hidden shadow-md group"
              >
                <Image
                  src={src}
                  alt="Bomberos Voluntarios de Raco en operativo"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </a>
            ))}
          </div>
        </section>

        {/* --- REDES --- */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a href={CONTACTO.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-white p-5 rounded-3xl shadow-md border-b-4 border-pink-400 hover:bg-gray-50 transition-colors">
            <div className="bg-pink-100 text-pink-600 p-3 rounded-2xl shrink-0">
              <Instagram size={26} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">Instagram</h3>
              <p className="text-xs text-gray-500 font-medium">@bomberos_voluntarios_raco</p>
            </div>
          </a>
          <a href={CONTACTO.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-white p-5 rounded-3xl shadow-md border-b-4 border-blue-400 hover:bg-gray-50 transition-colors">
            <div className="bg-blue-100 text-blue-600 p-3 rounded-2xl shrink-0">
              <Facebook size={26} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">Facebook</h3>
              <p className="text-xs text-gray-500 font-medium">Bomberos Voluntarios de Raco</p>
            </div>
          </a>
        </section>

      </div>
    </main>
  );
}

"use client";
/* @/components/ActivitiesSection.tsx */
import { useState, useMemo, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import {
  Mountain,
  MapPin,
  ShoppingBag,
  Footprints,
  Download,
  PartyPopper,
  Calendar,
  Clock,
  Repeat
} from "lucide-react";

// --- TIPOS ---
type Categoria = "trekking" | "caminata" | "feria" | "cultura" | "fiesta";

interface EventoBase {
  category: Categoria;
  activity: string;
  location: string;
  municipio: string;
  time: string;
  badge?: string;
}

type Evento =
  // Fecha única: "DD/MM/YYYY"
  | (EventoBase & { kind: "puntual"; date: string })
  // Evento que dura varios días seguidos (ej: festival del 28/07 al 02/08)
  | (EventoBase & { kind: "rango"; start: string; end: string })
  // Periódico por día de semana (0=Dom, 1=Lun ... 6=Sáb), con vigencia
  | (EventoBase & {
      kind: "recurrente";
      weekdays: number[];
      frecuencia: string; // Etiqueta visible: "Todos los días", "Jue a Dom", etc.
      desde?: string;
      hasta: string;
    });

// Ocurrencia concreta (una tarjeta en la agenda)
interface Ocurrencia extends EventoBase {
  kind: Evento["kind"];
  fecha: Date;
  badge?: string;
}

// Cronograma oficial de verano 2027 · public/doc/verano-2027.pdf
const salidas: (Omit<EventoBase, "municipio"> & { dates: string[] })[] = [
  {
    category: "trekking", activity: "Trekking Raco / Portezuelo",
    location: "Estación de Servicio, Ruta 341, km 25", time: "07:00 hs",
    dates: ["29/12/2026", "21/01/2027", "13/02/2027"],
  },
  {
    category: "trekking", activity: "Trekking Bosque de las Acacias",
    location: "Club Juventud Unida, Ruta 340, km 15", time: "07:00 hs",
    dates: ["31/12/2026", "23/01/2027", "16/02/2027"],
  },
  {
    category: "caminata", activity: "Caminata Villa de Raco",
    location: "Casa de la Cultura, Ruta 341, km 20", time: "09:00 hs",
    dates: ["01/01/2027", "08/01/2027", "22/01/2027", "29/01/2027", "12/02/2027", "19/02/2027", "05/03/2027"],
  },
  {
    category: "trekking", activity: "Trekking Siambón / Cascada Río Noque",
    location: "Estación de Servicio, Ruta 341, km 25", time: "07:00 hs",
    dates: ["02/01/2027", "26/01/2027", "18/02/2027"],
  },
  {
    category: "trekking", activity: "Trekking Cumbres Chicas",
    location: "Casa de la Cultura, Ruta 341, km 20", time: "07:00 hs",
    dates: ["05/01/2027", "28/01/2027", "20/02/2027"],
  },
  {
    category: "trekking", activity: "Trekking Telégrafo",
    location: "Club Juventud Unida, Ruta 340, km 15", time: "07:00 hs",
    dates: ["07/01/2027", "30/01/2027", "23/02/2027"],
  },
  {
    category: "trekking", activity: "Trekking Vuelta al Maciel",
    location: "Estación de Servicio, Ruta 341, km 25", time: "07:00 hs",
    dates: ["09/01/2027", "02/02/2027", "25/02/2027"],
  },
  {
    category: "feria", activity: "Feria de Producción Local",
    location: "Casa de la Cultura, Ruta 341, km 20", time: "17:00 hs",
    dates: ["09/01/2027", "16/01/2027", "23/01/2027", "30/01/2027", "06/02/2027", "13/02/2027", "20/02/2027", "27/02/2027", "06/03/2027"],
  },
  {
    category: "feria", activity: "Feria de Producción Local",
    location: "Casa de la Cultura, Ruta 341, km 20", time: "09:00 hs",
    dates: ["10/01/2027", "17/01/2027", "24/01/2027", "31/01/2027", "07/02/2027", "14/02/2027", "21/02/2027", "28/02/2027"],
  },
  {
    category: "trekking", activity: "Trekking Portezuelo / Raco",
    location: "B° Privado El Portezuelo, acceso principal", time: "07:00 hs",
    dates: ["12/01/2027", "04/02/2027", "27/02/2027"],
  },
  {
    category: "trekking", activity: "Trekking Cruz de Yampa",
    location: "Casa de la Cultura, Ruta 341, km 20", time: "07:00 hs",
    dates: ["14/01/2027", "06/02/2027", "02/03/2027"],
  },
  {
    category: "caminata", activity: "Caminata Villa / Rancho de Atahualpa",
    location: "Casa de la Cultura, Ruta 341, km 20", time: "09:00 hs",
    dates: ["15/01/2027", "05/02/2027", "26/02/2027"],
  },
  {
    category: "trekking", activity: "Trekking La Sala / Río Grande",
    location: "Escuela Carrone, Ruta 340, km 13", time: "07:00 hs",
    dates: ["16/01/2027", "09/02/2027", "04/03/2027"],
  },
  {
    category: "trekking", activity: "Trekking Cascada Escondida",
    location: "Club Juventud Unida, Ruta 340, km 15", time: "07:00 hs",
    dates: ["19/01/2027", "11/02/2027", "06/03/2027"],
  },
  {
    category: "fiesta", activity: "Fiesta del Caballo Cerreño",
    location: "Ruta 341, km 26", time: "07:00 a 21:00 hs",
    dates: ["29/01/2027", "30/01/2027"],
  },
  {
    category: "fiesta", activity: "Fiesta del Caballo Cerreño",
    location: "Ruta 341, km 26", time: "07:00 a 04:00 hs",
    dates: ["31/01/2027"],
  },
];

const RAW_DATA: Evento[] = salidas.flatMap(({ dates, ...actividad }) =>
  dates.map(date => ({ ...actividad, municipio: "Raco", kind: "puntual" as const, date }))
);

// --- MOTOR DE OCURRENCIAS ---
const VENTANA_DIAS = 60; // Cuántos días hacia adelante expande los recurrentes

const parseDate = (dateStr: string) => {
  const [day, month, year] = dateStr.split("/").map(Number);
  return new Date(year, month - 1, day);
};

const fmtCorta = (dateStr: string) => dateStr.slice(0, 5); // "DD/MM"

function getOcurrencias(hoy: Date): Ocurrencia[] {
  const fin = new Date(hoy);
  fin.setDate(fin.getDate() + VENTANA_DIAS);

  const out: Ocurrencia[] = [];

  for (const ev of RAW_DATA) {
    const base = {
      kind: ev.kind,
      category: ev.category,
      activity: ev.activity,
      location: ev.location,
      municipio: ev.municipio,
      time: ev.time,
      badge: ev.badge,
    };

    if (ev.kind === "puntual") {
      const fecha = parseDate(ev.date);
      if (fecha >= hoy) out.push({ ...base, fecha });

    } else if (ev.kind === "rango") {
      const start = parseDate(ev.start);
      const end = parseDate(ev.end);
      if (end >= hoy) {
        // Si ya empezó, se ancla en hoy con etiqueta "En curso"
        const enCurso = start < hoy;
        out.push({
          ...base,
          fecha: enCurso ? new Date(hoy) : start,
          badge: enCurso
            ? `En curso · hasta el ${fmtCorta(ev.end)}`
            : `Del ${fmtCorta(ev.start)} al ${fmtCorta(ev.end)}`,
        });
      }

    } else {
      // Recurrente: expandir cada día de semana dentro de la ventana y la vigencia
      const desde = ev.desde ? parseDate(ev.desde) : hoy;
      const hasta = parseDate(ev.hasta);
      const cursor = new Date(Math.max(hoy.getTime(), desde.getTime()));
      const limite = new Date(Math.min(fin.getTime(), hasta.getTime()));

      while (cursor <= limite) {
        if (ev.weekdays.includes(cursor.getDay())) {
          out.push({ ...base, fecha: new Date(cursor), badge: ev.frecuencia });
        }
        cursor.setDate(cursor.getDate() + 1);
      }
    }
  }

  out.sort((a, b) => a.fecha.getTime() - b.fecha.getTime() || a.time.localeCompare(b.time));
  return out;
}

const fechaRaco = new Intl.DateTimeFormat("en-GB", { timeZone: "America/Argentina/Tucuman" });
function observarFecha(actualizar: () => void) {
  const timer = window.setInterval(actualizar, 60000);
  return () => window.clearInterval(timer);
}

export default function ActivitiesSection() {
  const [filtro, setFiltro] = useState<string>("todos");

  // Filtros disponibles
  const filtros = [
    { id: "todos", label: "Ver Todo", color: "bg-gray-800", text: "text-white" },
    { id: "trekking", label: "Trekking", color: "bg-green-100", text: "text-green-800", icon: Mountain },
    { id: "caminata", label: "Caminatas", color: "bg-orange-100", text: "text-orange-800", icon: Footprints },
    { id: "feria", label: "Ferias", color: "bg-purple-100", text: "text-purple-800", icon: ShoppingBag },
    { id: "fiesta", label: "Festivales", color: "bg-red-100", text: "text-red-800", icon: PartyPopper },
  ];

  // El HTML estático parte de la agenda completa y se actualiza con la fecha de Raco.
  const hoy = useSyncExternalStore(observarFecha, () => fechaRaco.format(), () => "29/12/2026");
  const ocurrencias = useMemo(() => getOcurrencias(parseDate(hoy)), [hoy]);

  // Helper para obtener mes y año (Ej: "ENERO 2027")
  const getMonthYear = (date: Date) => {
    return date.toLocaleDateString("es-AR", { month: "long", year: "numeric" }).toUpperCase();
  };

  // Helper para nombre del día y número (Ej: "SÁB 10")
  const getDayDisplay = (date: Date) => {
    const dayName = date.toLocaleDateString("es-AR", { weekday: "short" }).toUpperCase().replace('.', '');
    const dayNumber = date.getDate();
    return { dayName, dayNumber };
  };

  // 1. Filtrar por categoría
  const filteredData = ocurrencias.filter(
    item => filtro === "todos" ? true : item.category === filtro
  );

  // 2. Agrupar por Mes
  const groupedData = useMemo(() => {
    const groups: Record<string, Ocurrencia[]> = {};
    filteredData.forEach(item => {
      const monthYear = getMonthYear(item.fecha);
      if (!groups[monthYear]) groups[monthYear] = [];
      groups[monthYear].push(item);
    });
    return groups;
  }, [filteredData]);

  // Colores por categoría (para la barrita lateral)
  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'trekking': return 'bg-green-600';
      case 'caminata': return 'bg-orange-500';
      case 'feria': return 'bg-purple-600';
      case 'cultura': return 'bg-blue-600';
      case 'fiesta': return 'bg-red-600';
      default: return 'bg-gray-400';
    }
  };

  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case 'trekking': return 'bg-green-50 text-green-600';
      case 'caminata': return 'bg-orange-50 text-orange-600';
      case 'feria': return 'bg-purple-50 text-purple-600';
      case 'cultura': return 'bg-blue-50 text-blue-600';
      case 'fiesta': return 'bg-red-50 text-red-600';
      default: return 'bg-gray-50 text-gray-600';
    }
  };

  const consultaWhatsApp = (actividad: Ocurrencia) => {
    const numero = "5493816908950";
    const fechaStr = actividad.fecha.toLocaleDateString("es-AR");
    const mensaje = `Hola! Quisiera más información sobre la actividad "${actividad.activity}" del día ${fechaStr}.`;
    return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
  };

  return (
    <section id="agenda" className="container mx-auto px-4 md:px-6 mb-20">

      {/* --- HEADER COMPACTO --- */}
      <div className="mb-4">
        <h2 className="text-2xl md:text-3xl font-black text-gray-800 mb-6 flex items-center gap-2">
          <Calendar className="text-naranja" />
          Agenda de verano 2027
        </h2>

        <div className="mb-5 rounded-2xl bg-white p-5 text-sm text-gray-700 shadow-sm space-y-3">
          <p className="font-bold text-primary">Del 29 de diciembre de 2026 al 6 de marzo de 2027</p>
          <p>
            <strong>Los trekkings guiados y las caminatas son a la gorra.</strong> Llegá puntual al punto de encuentro
            con calzado de buen agarre, gorra, protector solar y suficiente agua.
          </p>
          <p>
            Para inscripciones, consultas y estado de los senderos, llamá al{" "}
            <a className="font-bold text-primary underline" href="tel:+543816908950">3816908950</a> o al{" "}
            <a className="font-bold text-primary underline" href="tel:+543815237903">3815237903</a>.
          </p>
          <a href="/doc/verano-2027.pdf" download className="inline-flex items-center gap-2 font-bold text-primary hover:underline">
            <Download size={18} /> Descargar cronograma completo (PDF)
          </a>
        </div>

        {/* --- FILTROS HORIZONTALES (Scrollable en móvil) --- */}
        <div className="flex gap-3 overflow-x-auto py-2 scrollbar-hide snap-x overflow-y-visible pl-4">
          {filtros.map((f) => {
            const Icon = f.icon;
            const isActive = filtro === f.id;
            return (
              <button
                key={f.id}
                aria-pressed={isActive}
                onClick={() => setFiltro(f.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all border snap-start z-10 ${isActive
                  ? "bg-primary text-white border-primary shadow-lg scale-105"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                  }`}
              >
                {Icon && <Icon size={16} className={isActive ? "text-white" : f.text.replace("text-", "text-opacity-70 text-")} />}
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* --- LISTA TIPO AGENDA --- */}
      <div className="flex flex-col gap-8">
        {/* Sin AnimatePresence: con varios meses (varios hijos) los nodos salientes no se desmontan al cambiar de filtro */}
        {ocurrencias.length === 0 ? (
          <p className="text-center text-gray-600">Finalizó la agenda de verano 2027.</p>
        ) : Object.keys(groupedData).length > 0 ? (
            Object.keys(groupedData).map((month) => (
              <motion.div
                key={`${filtro}-${month}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative"
              >
                {/* CABECERA DE MES (Sticky) */}
                <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm py-3 border-b border-gray-100 mb-2">
                  <h3 className="font-black text-gray-400 tracking-widest uppercase text-xl">{month}</h3>
                </div>

                {/* ITEMS DEL MES */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {groupedData[month].map((item, idx) => {
                    const { dayName, dayNumber } = getDayDisplay(item.fecha);
                    const catColor = getCategoryColor(item.category);

                    return (
                      <a
                        key={idx}
                        href={consultaWhatsApp(item)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex text-left bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition-all relative overflow-hidden cursor-pointer"
                      >
                        {/* Indicador de Color Lateral */}
                        <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${catColor}`} />

                        {/* Columna FECHA (Izquierda) */}
                        <div className="flex flex-col items-center justify-center pr-4 border-r border-gray-100 min-w-14 pl-2">
                          <span className="text-xs font-bold text-gray-400 uppercase">{dayName}</span>
                          <span className="text-2xl font-black text-gray-800 leading-none">{dayNumber}</span>
                        </div>

                        {/* Columna INFO (Centro) */}
                        <div className="flex-1 pl-4 flex flex-col justify-center">
                          {/* Categoría + badge de recurrencia/rango */}
                          <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                            <span className={`text-[10px] font-bold uppercase tracking-wider w-fit px-2 py-0.5 rounded-md ${getCategoryBadge(item.category)}`}>
                              {item.category === 'fiesta' ? 'festival' : item.category}
                            </span>
                            {item.badge && (
                              <span className="text-[10px] font-bold uppercase tracking-wider w-fit px-2 py-0.5 rounded-md bg-gray-100 text-gray-500 flex items-center gap-1">
                                {item.kind === 'recurrente' && <Repeat size={10} className="shrink-0" />}
                                {item.badge}
                              </span>
                            )}
                          </div>

                          <h4 className="font-bold text-gray-800 leading-tight mb-1.5">
                            {item.activity}
                          </h4>

                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                              <Clock size={12} className="shrink-0" />
                              {item.time}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-gray-400">
                              <MapPin size={12} className="shrink-0" />
                              <span className="break-words">{item.municipio} · {item.location}</span>
                            </div>
                          </div>
                        </div>

                      </a>
                    );
                  })}
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
              <p className="text-gray-400 font-medium">No se encontraron actividades con este filtro.</p>
              <button onClick={() => setFiltro("todos")} className="mt-4 text-sm font-bold text-primary underline">
                Ver todas las actividades
              </button>
            </div>
          )}
      </div>

    </section>
  );
}

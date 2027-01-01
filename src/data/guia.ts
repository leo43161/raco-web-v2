// src/data/guia.ts

export interface SeccionGuia {
  id: string;
  titulo: string;
  bajada?: string; // Texto introductorio corto
  contenido: string[]; // Párrafos principales
  destacado?: string; // Texto para resaltar (alertas, notas)
  items?: { label: string; valor: string }[]; // Para listas tipo clave-valor (ej: velocidades)
}

export interface CronogramaResiduos {
  dia: string;
  zona: string;
}

export interface InfoCAPS {
  nombre: string;
  ubicacion: string;
  horarios: string[];
  contacto?: string;
  imagen?: string; // Flyer con el detalle de servicios
}

// --- 1. DATOS DE SALUD (CAPS) ---
export const DATA_CAPS: InfoCAPS[] = [
  {
    nombre: "CAPS Raco",
    ubicacion: "Ruta 341 km 22",
    horarios: [
      "Enfermería: Lunes a Viernes de 07:00 a 19:00 hs.",
      "Enfermería: Sábados, Domingos y Feriados 24 hs.",
      "Médico: Lunes y Viernes de 08:00 a 13:00 hs.",
      "Médico: Martes, Miércoles y Jueves de 08:00 a 17:00 hs.",
      "Médico: Fines de semana y Feriados de 07:00 a 19:00 hs."
    ]
  },
  {
    nombre: "CAPS Dominga Guerrero",
    ubicacion: "Ruta 340 km 14 (Valle de San Javier)",
    horarios: [
      "Clínico: Lunes, Miércoles y Viernes (Mañana y Tarde).",
      "Pediatría: Lunes a Viernes (Mañana).",
      "Fonoaudióloga: Lunes (Mañana y Tarde).",
      "Obstetra: Miércoles (Mañana y Tarde).",
      "Odontóloga: Martes, Miércoles y Jueves (Mañana).",
      "Nutricionista: Miércoles cada 15 días y Viernes (Mañana y Tarde).",
      "Enfermería: Lunes a Viernes (Mañana y Tarde).",
      "Farmacia: Lunes a Viernes (Mañana y Tarde)."
    ],
    contacto: "3815662715",
    imagen: "/img/caps/dominga-guerrero.jpg"
  },
  {
    nombre: "CAPS Carlos Murga",
    ubicacion: "Ruta 341 km 30 (El Siambón)",
    horarios: [
      "Enfermería: de 07:00 a 19:00 hs.",
      "Médico: de 08:00 a 13:00 hs."
    ]
  }
];

export const DATA_AMBULANCIA = "Los 3 CAPS tienen servicio de ambulancia activo las 24 hs.";

// --- 2. RECOLECCIÓN DE RESIDUOS (CRONOGRAMA SECOS) ---
// SUSPENSION_ACTIVA: se vuelve false automáticamente al reconstruir después del 5/5
const _FECHA_FIN_SUSPENSION = new Date("2026-05-05T00:00:00");
export const SUSPENSION_ACTIVA = new Date() < _FECHA_FIN_SUSPENSION;
export const AVISO_SUSPENSION_RESIDUOS = "Sin recolección esta semana. Retoma el Lunes 4/5 con el cronograma habitual.";

export const DATA_RESIDUOS_SECOS: CronogramaResiduos[] = [
  { dia: "Martes", zona: "Desde el Río Grande hasta la Estación de Servicio." },
  { dia: "Miércoles", zona: "Desde la Estación de Servicio hasta el Cementerio." },
  { dia: "Jueves", zona: "Desde el Cementerio hasta Las Tuquitas." },
  { dia: "Viernes", zona: "Valle de San Javier." }
];
export const DATA_RESIDUOS_HUMEDOS: CronogramaResiduos[] = SUSPENSION_ACTIVA
  ? [{ dia: "Jueves 30/4", zona: "A partir de las 07:00 hs" }]
  : [{ dia: "Lunes y Viernes", zona: "A partir de las 07:00 hs" }];

export const NOTA_RESIDUOS = "Los residuos secos deben depositarse después de las 12:00 hs. Para residuos especiales (chatarra o escombros), comunicarse con la Comuna.";
export const NOTA_RESIDUOS_HUMEDOS = "Respetar el día y horario establecido. De lo contrario, no sacar la basura para mantener la limpieza.";

// --- TEMPORADA ALTA: HORARIO ESPECIAL DE RECOLECCIÓN (ENERO 2027) ---
// Entra y sale solo en el navegador del visitante (hora argentina, -03:00).
// Fuera de este rango rige DIAS_RECOLECCION.
export const DIAS_RECOLECCION = "Lunes y Viernes";
export const TEMPORADA_ALTA = {
  desde: new Date("2027-01-02T06:00:00-03:00"),
  hasta: new Date("2027-02-01T00:00:00-03:00"),
  titulo: "Enero 2027 · Temporada alta",
  dias: "Lunes, Miércoles y Viernes",
  hora: "7 hs",
  zonas: ["Raco", "El Siambón", "Valle de San Javier"],
  recordatorios: [
    "Recordá respetar los horarios de recolección y no sacar la basura fuera del mismo.",
    "Separá tus residuos, es obligatorio.",
    "Sacá los residuos reciclables en bolsa separada."
  ]
};

// --- FERIADO: REPROGRAMACIÓN PUNTUAL DE LA RECOLECCIÓN ---
// La placa se oculta sola en el navegador del visitante a partir de esta fecha
// (día siguiente a la recolección reprogramada). No hace falta redeployar.
export const FECHA_FIN_FERIADO = new Date("2026-11-25T00:00:00");
export const AVISO_FERIADO_RESIDUOS = {
  motivo: "Por el feriado nacional del",
  diaFeriado: "Lunes 23 de Noviembre",
  leyenda: "La recolección se realizará el",
  diaReprogramado: "Martes 24 de Noviembre",
  contacto: "Ante cualquier duda, comunicate con nosotros de Lunes a Viernes de 8 a 13 horas:"
};

// --- 3. TEXTOS NORMATIVOS Y CONVIVENCIA ---
export const DATA_NORMATIVAS: SeccionGuia[] = [
  {
    id: "transito",
    titulo: "Circulación Vehicular",
    bajada: "Es importante que al llegar a Raco hagas un 'cambio de chip'. Estás en un lugar de descanso.",
    contenido: [
      "En los caminos internos hay niños jugando y gente a caballo. Por favor, respetá las velocidades máximas.",
      "Las motos tienen prohibida la circulación con escapes libres y ausencia de luces."
    ],
    items: [
      { label: "Ruta", valor: "Máx 60 km/h" },
      { label: "Cruces con caminos", valor: "Máx 40 km/h" },
      { label: "Caminos internos", valor: "Máx 30 km/h" }
    ],
    destacado: "Cualquier anormalidad denunciada a la Comisaría: 0381 4925 266"
  },
  {
    id: "caballos",
    titulo: "Tenencia Responsable de Caballos",
    bajada: "Raco es la villa de los caballos y para preservarla debemos ser responsables.",
    contenido: [
      "El propietario tiene la obligación de enterrar a sus animales cuando mueren.",
      "En caso de dudas sobre cómo proceder, podés comunicarte con la Comuna para asesorarte sobre las distintas posibilidades de resolución."
    ]
  },
  {
    id: "plogging",
    titulo: "¡Juntos construimos un Raco más limpio!",
    bajada: "Pequeñas acciones de cada uno hacen una gran diferencia para toda la comunidad.",
    contenido: [
      "Cumplí con el horario de recolección de residuos establecido ({dias}, a partir de las 7hs).",
      "Si ves basura y podés levantarla, hacelo aunque no sea tuya.",
      "No dejes los residuos en el suelo ni al alcance de perros u otros animales.",
      "No uses el espacio público ni sitios baldíos como basural improvisado.",
      "Si te gusta ver a Raco limpio y salís a caminar, llevá una bolsa vacía y hacé Plogging (recoger botellas y residuos que veas en el camino).",
      "Nuestra comuna tiene más de 200 km de red vial y senderos. La única manera de mantenerla limpia es colaborando entre todos."
    ],
    destacado: "¡Juntos construimos un Raco más limpio!"
  },
  {
    id: "estafas",
    titulo: "Evitá Estafas Inmobiliarias",
    contenido: [
      "Antes de comprar un terreno, consultá en la Comuna sobre la regularidad de los lotes y la situación catastral.",
      "La Comuna NO proporciona agua ni luz, ni permite la construcción en loteos no autorizados."
    ],
    destacado: "Asesorate gratis en la Comuna antes de invertir."
  }
];

// --- 4. TELÉFONOS ÚTILES (Para botones rápidos) ---
export const TELEFONOS = {
  comisaria: "03814925266",
  bomberos: "3813398853",
  ambulancia: "107",
  comuna: "5493816908950"
};
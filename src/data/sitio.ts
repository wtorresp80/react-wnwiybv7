// ============================================================
//  DATOS DE LA IGLESIA — edita aquí y se actualiza toda la página
// ============================================================

export const iglesia = {
  nombre: 'Iglesia Wesleyana Suba',
  lema: 'Lugar de Provisión y Crecimiento',
  descripcion:
    'Iglesia Wesleyana Suba, Lugar de Provisión y Crecimiento: una comunidad cristiana en Suba, Bogotá. Conoce nuestros horarios de reunión, ubicación y cómo ser parte de nuestra familia.',
  url: 'https://www.wesleyansuba.org',
  correo: 'provision@wesleyansuba.org',

  // WhatsApp: escribe el número con indicativo y sin espacios, p. ej. '573001234567'.
  // Mientras esté vacío, el botón de WhatsApp no aparece en la página.
  whatsapp: '573044097579',
  telefonoVisible: '+57 304 409 7579',

  // Página del ministerio de jóvenes (menú, horarios y pie de página)
  jovenes: { nombre: 'FireGeneration', url: 'https://firegeneration.wesleyansuba.org' },

  direccion: {
    calle: 'Cra. 99a #135-06',
    barrio: 'Suba',
    ciudad: 'Bogotá',
    pais: 'Colombia',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Cra.+99a+%23135-06,+Suba,+Bogot%C3%A1,+Colombia',
  },

  redes: [
    { nombre: 'YouTube', icono: 'youtube', url: 'https://www.youtube.com/@iglesiaprovisionycrecimiento' },
    { nombre: 'Instagram', icono: 'instagram', url: 'https://www.instagram.com/iwsuba/' },
    { nombre: 'Facebook', icono: 'facebook', url: 'https://www.facebook.com/IglesiaIWS/' },
  ],
} as const;

// ------------------------------------------------------------
//  RESPONSABLE DEL TRATAMIENTO DE DATOS (política de privacidad)
// ------------------------------------------------------------
export const privacidad = {
  responsable: 'Iglesia Wesleyana Distrito Central',
  nit: '900.302.800-7',
  domicilio: 'Bogotá, Colombia',
  atiende: 'El equipo pastoral de la Iglesia Wesleyana Suba',
  vigenteDesde: '8 de diciembre de 2026',
};

// ------------------------------------------------------------
//  HORARIOS
//  Si cambias una hora, cambia los dos: `hora` (texto) e `inicios` (cuenta regresiva).
//  porConfirmar: true  → muestra una etiqueta "Por confirmar".
//  Antes de publicar, completa la hora y cambia porConfirmar a false.
// ------------------------------------------------------------
export type Horario = {
  dia: string;
  hora: string;                     // texto que se muestra
  inicios: string[];                // horas de inicio en formato 24 h, para la cuenta regresiva
  iniciosUltimaSemana?: string[];   // horas adicionales el último de ese día en el mes
  exceptoPrimeroDelMes?: boolean;   // true → no hay el primero de ese día en el mes
  titulo: string;
  descripcion: string;
  nota?: string;
  porConfirmar?: boolean;
  receso?: string;                  // reunión en pausa: muestra este texto y no entra en la cuenta regresiva
  enlace?: { url: string; texto: string };
};

export const horariosSemanales: Horario[] = [
  {
    dia: 'Domingo',
    hora: '7:00 a. m. y 10:30 a. m.',
    inicios: ['07:00', '10:30'],
    iniciosUltimaSemana: ['17:00'],
    titulo: 'Reunión Dominical',
    descripcion: 'Ven y comparte con nosotros un tiempo especial en familia escuchando la Palabra de Dios.',
    nota: 'El último domingo del mes también a las 5:00 p. m.',
  },
  {
    dia: 'Martes',
    hora: '6:30 p. m.',
    inicios: ['18:30'],
    titulo: 'Reunión de Adoración',
    descripcion: 'Un espacio dedicado a exaltar el nombre de Dios a través de la alabanza y la adoración.',
  },
  {
    dia: 'Jueves',
    hora: '6:30 p. m.',
    inicios: ['18:30'],
    titulo: 'Reunión de Oración',
    descripcion: 'Nos unimos en clamor y ruego. Creemos en el poder de la oración en comunidad.',
  },
  {
    dia: 'Sábado',
    hora: '9:30 a. m.',
    inicios: ['09:30'],
    exceptoPrimeroDelMes: true,
    titulo: 'Ayuno',
    descripcion: 'Una mañana para buscar el rostro de Dios en ayuno y oración.',
    nota: 'Excepto el primer sábado de cada mes.',
  },
  {
    dia: 'Sábado',
    hora: '5:00 p. m.',
    inicios: ['17:00'],
    titulo: 'Reunión de Jóvenes',
    descripcion: 'Un tiempo dinámico y lleno de energía para que los jóvenes conecten con su propósito.',
    // Al confirmar el regreso, borra la línea `receso`.
    receso: 'Regresamos el sábado 6 de febrero, fecha por confirmar.',
    enlace: { url: 'https://firegeneration.wesleyansuba.org', texto: 'Visitar FireGeneration' },
  },
];

// Fechas en las que NO habrá reuniones (año-mes-día). La cuenta regresiva las salta.
// Ejemplo: ['2027-01-01', '2027-03-26']
export const diasSinReunion: string[] = [
  '2026-12-26', '2026-12-29',
  '2027-01-02', '2027-01-05', '2027-01-07', '2027-01-09',
];

// Fechas con un horario distinto al habitual. Lo que pongas aquí reemplaza las reuniones de ese día.
export const fechasEspeciales: Record<string, { titulo: string; inicios: string[] }[]> = {
  '2026-12-27': [{ titulo: 'Reunión Dominical', inicios: ['07:00', '10:30'] }],
  '2026-12-31': [
    { titulo: 'En gratitud a Dios', inicios: ['19:00'] },
    { titulo: 'Vigilia de fin de año', inicios: ['21:00'] },
  ],
};

// Aviso sobre los horarios. Cada línea se oculta sola después de su fecha `hasta`, y el aviso
// completo cuando ya no quedan líneas. Usa null para no mostrar ninguno.
export const avisoHorarios: { titulo: string; lineas: { hasta: string; cuando: string; que: string }[] } | null = {
  titulo: 'Horario de fin y comienzo de año',
  lineas: [
    { hasta: '2026-12-26', cuando: 'Sábado 26 de diciembre', que: 'No hay reuniones' },
    { hasta: '2026-12-27', cuando: 'Domingo 27 de diciembre', que: '7:00 a. m. y 10:30 a. m. No hay reunión en la tarde' },
    { hasta: '2026-12-29', cuando: 'Martes 29 de diciembre', que: 'No hay reunión' },
    { hasta: '2026-12-31', cuando: 'Jueves 31 de diciembre, 7:00 p. m. a 8:30 p. m.', que: 'En gratitud a Dios' },
    { hasta: '2026-12-31', cuando: 'Jueves 31 de diciembre, 9:00 p. m. a 12:00 a. m.', que: 'Vigilia y recibiendo el año 2027 en la presencia de Dios' },
    { hasta: '2027-01-02', cuando: 'Sábado 2 de enero', que: 'No hay reuniones' },
    { hasta: '2027-01-03', cuando: 'Domingo 3 de enero', que: '7:00 a. m. y 10:30 a. m.' },
    { hasta: '2027-01-09', cuando: 'Del lunes 4 al sábado 9 de enero', que: 'No hay reuniones' },
    { hasta: '2027-01-10', cuando: 'Domingo 10 de enero', que: '7:00 a. m. y 10:30 a. m.' },
  ],
};

// Reuniones adicionales (vigilia, parejas, etc.). Déjalo vacío para ocultar la sección.
export const horariosEspeciales: Horario[] = [];

// ------------------------------------------------------------
//  DONACIONES
// ------------------------------------------------------------
export const donaciones = {
  banco: 'Bancolombia',
  tipoCuenta: 'Ahorros',
  numeroCuenta: '57349982325',
  llave: '0090866521',
  titular: 'Iglesia Wesleyana Distrito Central',
  nit: '900302800',
  // Texto que explica el titular de la cuenta.
  notaTitular:
    'La cuenta está a nombre de la Iglesia Wesleyana Distrito Central, a la cual pertenece nuestra congregación.',
};

// ------------------------------------------------------------
//  FOTOS
//  Mientras no haya fotos reales, se muestra el diseño sin foto.
//  Para agregarlas: guárdalas en public/fotos/ y escribe aquí la ruta,
//  por ejemplo heroFondo: '/fotos/culto.jpg'.
//  (No usamos fotos alojadas en otros sitios para no enviar datos de
//  los visitantes a terceros.)
// ------------------------------------------------------------
export const fotos: { heroFondo: string | null; comunidad: string | null } = {
  heroFondo: null,
  comunidad: null,
};

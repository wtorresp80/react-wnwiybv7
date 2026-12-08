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
//  porConfirmar: true  → muestra una etiqueta "Por confirmar".
//  Antes de publicar, completa la hora y cambia porConfirmar a false.
// ------------------------------------------------------------
export type Horario = {
  dia: string;
  hora: string;
  titulo: string;
  descripcion: string;
  icono: string;
  nota?: string;
  porConfirmar?: boolean;
  enlace?: { url: string; texto: string };
};

export const horariosSemanales: Horario[] = [
  {
    dia: 'Domingo',
    hora: '7:00 a. m. y 10:30 a. m.',
    titulo: 'Reunión Dominical',
    descripcion: 'Ven y comparte con nosotros un tiempo especial en familia escuchando la Palabra de Dios.',
    nota: 'El último domingo del mes también a las 5:00 p. m.',
    icono: 'users',
  },
  {
    dia: 'Martes',
    hora: '6:30 p. m.',
    titulo: 'Reunión de Adoración',
    descripcion: 'Un espacio dedicado a exaltar el nombre de Dios a través de la alabanza y la adoración.',
    icono: 'heart',
  },
  {
    dia: 'Jueves',
    hora: '6:30 p. m.',
    titulo: 'Reunión de Oración',
    descripcion: 'Nos unimos en clamor y ruego. Creemos en el poder de la oración en comunidad.',
    icono: 'book',
  },
  {
    dia: 'Sábado',
    hora: '9:30 a. m.',
    titulo: 'Ayuno',
    descripcion: 'Una mañana para buscar el rostro de Dios en ayuno y oración.',
    nota: 'Excepto el primer sábado de cada mes.',
    icono: 'sun',
  },
  {
    dia: 'Sábado',
    hora: '5:00 p. m.',
    titulo: 'Reunión de Jóvenes',
    descripcion: 'Un tiempo dinámico y lleno de energía para que los jóvenes conecten con su propósito.',
    icono: 'flame',
    enlace: { url: 'https://firegeneration.wesleyansuba.org', texto: 'Visitar FireGeneration' },
  },
];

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

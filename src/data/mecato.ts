// Única fuente de los textos y datos: la usan la página, los datos
// estructurados y /llms.txt. No cambiar textos sin aprobación de Manuel.

export const sitio = {
  nombre: 'Mecato',
  titulo: 'Mecato | Series y canales originales',
  descripcion:
    'Mecato crea series y canales originales para públicos específicos y les abre la puerta a las marcas.',
};

export const inicio = {
  titulo: 'Series y canales hechos para un público, no para todos.',
  texto: 'Mecato crea contenido original para públicos específicos y les abre la puerta a las marcas.',
};

export const queEs = {
  titulo: 'Qué es Mecato',
  texto:
    'Somos como una disquera, pero nuestros artistas son series y canales. Cada uno nace para un público específico, y las marcas pueden entrar desde el comienzo.',
};

export const seccionSeries = 'Lo que ya hicimos';

// `id` define el color del empaque (.serie-<id>) y el archivo de imagen (img/<id>.webp).
export const series = [
  {
    id: 'reina',
    nombre: 'La Reina del Norte',
    texto: 'Ella controla todo. Y es una perra.',
  },
  {
    id: 'justicia',
    nombre: 'Justicia en el Reino',
    texto: 'El príncipe León se enamora de una voz en una taberna. Ella busca justicia por su padre.',
  },
  {
    id: 'dinero',
    nombre: 'El dinero no huele',
    texto: 'Décimo vive de la orina de Roma, hasta que se enamora de una esclava que no puede comprar.',
  },
  {
    id: 'modi',
    nombre: 'Modi',
    texto:
      'Luna y Zack descubren que los monstruos no dan tanto miedo, y junto a ellos aprenden a ser valientes y a seguir su corazón.',
  },
];

export const pop = {
  nombre: 'Pop si acaso',
  estado: 'Próximamente',
  titulo: 'El chisme es la excusa.',
  texto: 'Analizamos por qué la cultura pop nos tiene obsesionados.',
};

export const marcas = {
  titulo: 'Entra desde el primer episodio.',
  texto: 'Hay dos formas de hacer parte de Mecato.',
  opciones: [
    {
      titulo: 'Dentro de la historia',
      texto: 'Tu marca tiene un papel en la serie y le suma a la trama. No la interrumpe.',
    },
    {
      titulo: 'Pauta en un canal',
      texto: 'Tu marca acompaña el canal desde que nace. Empezamos con Pop si acaso.',
    },
  ],
};

export const contacto = {
  boton: 'Hablemos por WhatsApp',
  whatsapp: 'https://wa.me/573017872595',
  telefono: '+57 301 787 2595',
  correo: 'hola@srhide.com',
};

// El calendario y la hoja de contactos son los mismos de srhide.com.
// Las preguntas son propias de Mecato: quien llega quiere hacer parte o comprar.
export const agenda = {
  menu: 'Agendar',
  titulo: 'Haz parte de Mecato',
  texto: 'Agenda una reunión de 30 minutos y te contamos cómo entrar.',
  campos: {
    nombre: 'Nombre',
    empresa: 'Marca o empresa',
    correo: 'Email',
    whatsapp: 'WhatsApp',
    interes: '¿Qué te interesa?',
    entrada: '¿Cómo quieres entrar?',
  },
  intereses: [...series.map((serie) => serie.nombre), pop.nombre, 'Todavía no sé'],
  entradas: [...marcas.opciones.map((opcion) => opcion.titulo), 'Quiero comprar una serie', 'Todavía no sé'],
  boton: 'Elegir horario',
  tituloCalendario: 'Elige tu horario',
  textoCalendario:
    'Selecciona el día y hora que mejor te quede. La reunión dura 30 minutos y es por videollamada.',
  enlace: 'Agendar reunión de 30 minutos',
  calendario: 'https://cal.com/srhide/30min',
  registro:
    'https://script.google.com/macros/s/AKfycbwuBWKYTJntPnmd21Oc3GWIQqoAMYSUGxqKX8Qv3_7DV4G9gyfL7Tmoq-8OBPEI8xhtPg/exec',
};

export const estudio = {
  nombre: 'Sr. Hide',
  url: 'https://srhide.com/',
  antes: 'Mecato es la unidad de contenido original de ',
  despues: ', estudio de video con IA en Bogotá.',
};

export const redes = [
  { nombre: 'Instagram', url: 'https://www.instagram.com/mecato.co' },
  { nombre: 'TikTok', url: 'https://www.tiktok.com/@mecato.co' },
  { nombre: 'YouTube', url: 'https://www.youtube.com/@mecato.series' },
];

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

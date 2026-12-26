// Versión en texto de la página para agentes de IA (https://llmstxt.org).
import { sitio, queEs, inicio, seccionSeries, series, pop, marcas, contacto, agenda, estudio, redes } from '../data/mecato';

const texto = `# ${sitio.nombre}

> ${sitio.descripcion}

${inicio.titulo}

${estudio.antes}[${estudio.nombre}](${estudio.url})${estudio.despues}

## ${queEs.titulo}

${queEs.texto}

## ${seccionSeries}

${series.map((s) => `- **${s.nombre}**: ${s.texto}`).join('\n')}

## ${pop.nombre} (${pop.estado})

${pop.titulo} ${pop.texto}

## Para marcas

${marcas.titulo} ${marcas.texto}

${marcas.opciones.map((o) => `- **${o.titulo}**: ${o.texto}`).join('\n')}

- [${agenda.enlace}](${agenda.calendario})
- [WhatsApp ${contacto.telefono}](${contacto.whatsapp})
- [Correo ${contacto.correo}](mailto:${contacto.correo})

## Redes

${redes.map((r) => `- [${r.nombre}](${r.url})`).join('\n')}
`;

export const GET = () => new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

/**
 * Respuestas simuladas que reemplazan a Gemini en la demo: reglas simples sobre el stock
 * sembrado. No consumen ninguna API.
 */
import { seed } from './seed';
import { formatCurrency } from '@/core/utils/finance';
import type { Vehiculo } from '@/core/types/vehiculo';

const normalize = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const CRITERIOS: [RegExp, (v: Vehiculo) => boolean][] = [
  [/pick ?up|camioneta/, (v) => v.tipo === 'PICKUP'],
  [/\bsuv\b/, (v) => v.tipo === 'SUV'],
  [/sedan/, (v) => v.tipo === 'SEDAN'],
  [/coupe|cupe|deportivo/, (v) => v.tipo === 'COUPE'],
  [/hatch|chico|compacto/, (v) => v.tipo === 'HATCHBACK'],
  [/utilitario|furgon|\bvan\b/, (v) => v.tipo === 'VAN'],
  [/electrico/, (v) => v.combustible === 'ELECTRICO'],
  [/hibrido/, (v) => v.combustible === 'HIBRIDO'],
  [/diesel/, (v) => v.combustible === 'DIESEL'],
  [/0 ?km|cero kilometro|nuevo/, (v) => v.kilometros === 0],
];

export function replyToCustomer(message: string): string {
  const text = normalize(message);
  const stock = seed.vehiculos.filter((v) => v.estado === 'Disponible');

  if (/financ|cuota|permuta|usado en parte|visita|turno/.test(text)) {
    return 'Un asesor comercial puede coordinar financiación, permutas y visitas. Tocá el botón de WhatsApp del sitio para seguir la consulta.';
  }

  const porNombre = stock.filter((v) =>
    normalize(`${v.marca} ${v.modelo}`)
      .split(' ')
      .some((word) => word.length > 1 && new RegExp(`\\b${word}\\b`).test(text))
  );
  let matches = porNombre.length > 0 ? porNombre : undefined;
  if (!matches) {
    const criterio = CRITERIOS.find(([regex]) => regex.test(text));
    if (criterio) matches = stock.filter(criterio[1]);
  }

  const barato = /barato|economic|accesible|menor precio/.test(text);
  if (!matches && !barato) {
    return 'Puedo buscar en el stock por marca o modelo, por segmento (pickup, SUV, sedán, coupé, hatchback), por combustible o por precio. Por ejemplo: "¿Tienen pickups?" o "El más económico".';
  }

  const lista = [...(matches ?? stock)]
    .sort((a, b) => a.precio_venta - b.precio_venta)
    .slice(0, barato ? 3 : 5)
    .map((v) => `- ${v.marca} ${v.modelo} ${v.anio}: ${formatCurrency(v.precio_venta)}, ${v.kilometros.toLocaleString('es-AR')} km`);

  if (lista.length === 0) return 'Por ahora no tenemos unidades de ese tipo en stock.';
  return `Esto es lo que tenemos disponible:\n\n${lista.join('\n')}\n\nPodés ver las fotos y la ficha completa desde el catálogo.`;
}

export function describeVehicle(v: {
  marca: string;
  modelo: string;
  anio: number;
  motorizacion?: string;
  borrador?: string;
}): string {
  return [
    `**${v.marca} ${v.modelo} ${v.anio}**, una unidad que se destaca en su segmento.`,
    `- **Motorización:** ${v.motorizacion || 'A confirmar'}\n- **Documentación:** lista para transferir`,
    v.borrador,
    '_Texto de ejemplo generado por la demo. La versión completa usa Gemini._',
  ]
    .filter(Boolean)
    .join('\n\n');
}

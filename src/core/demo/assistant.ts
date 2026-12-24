/**
 * Respuestas simuladas que reemplazan a Gemini en la demo: reglas simples sobre el stock
 * sembrado. No consumen ninguna API.
 */
import { seed } from './seed';
import { formatCurrency } from '@/core/utils/finance';
import { cuotaDesde, entregaMinima, PLAZO_MAXIMO } from '@/core/utils/cuotas';
import { formatCombustible, formatTransmision } from '@/core/utils/vehiculoLabels';
import type { Vehiculo } from '@/core/types/vehiculo';

const normalize = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const CRITERIOS: [RegExp, (v: Vehiculo) => boolean][] = [
  [/pick ?up|camioneta/, (v) => v.tipo === 'PICKUP'],
  [/\bsuv\b|familiar/, (v) => v.tipo === 'SUV'],
  [/sedan/, (v) => v.tipo === 'SEDAN'],
  [/coupe|cupe|deportivo/, (v) => v.tipo === 'COUPE'],
  [/hatch|chico|compacto/, (v) => v.tipo === 'HATCHBACK'],
  [/utilitario|furgon|\bvan\b/, (v) => v.tipo === 'VAN'],
  [/electrico/, (v) => v.combustible === 'ELECTRICO'],
  [/hibrido/, (v) => v.combustible === 'HIBRIDO'],
  [/diesel/, (v) => v.combustible === 'DIESEL'],
  [/\b0 ?km|cero kilometro|nuevo/, (v) => v.kilometros === 0],
];

// Palabras de un modelo que en realidad nombran un segmento
const NO_SON_NOMBRE = ['sedan'];

const disponibles = () => seed.vehiculos.filter((v) => v.estado === 'Disponible');

function nombrados(text: string, stock: Vehiculo[]): Vehiculo[] {
  return stock.filter((v) =>
    normalize(`${v.marca} ${v.modelo}`)
      .split(' ')
      .some((word) => word.length > 1 && !NO_SON_NOMBRE.includes(word) && new RegExp(`\\b${word}\\b`).test(text))
  );
}

const km = (v: Vehiculo) => (v.kilometros === 0 ? '0 km' : `${v.kilometros.toLocaleString('es-AR')} km`);
const nombre = (v: Vehiculo) => `${v.marca} ${v.modelo} ${v.anio}`;
const linea = (v: Vehiculo) => `- ${nombre(v)}: ${formatCurrency(v.precio_venta)}, ${km(v)}`;

const textoCuota = (v: Vehiculo) =>
  `entregando ${formatCurrency(entregaMinima(v.precio_venta))}, ${PLAZO_MAXIMO} cuotas de ${formatCurrency(cuotaDesde(v.precio_venta))} (tasa de ejemplo)`;

function comparar(auto: Vehiculo, text: string): string {
  const otros = disponibles().filter((v) => v.id !== auto.id);
  const cercania = (v: Vehiculo) =>
    Math.abs(v.precio_venta - auto.precio_venta) + (v.tipo === auto.tipo ? 0 : 1e12);
  const otro = nombrados(text, otros.filter((v) => v.modelo !== auto.modelo))[0] ?? [...otros].sort((a, b) => cercania(a) - cercania(b))[0];
  if (!otro) return 'No tengo otra unidad para comparar en este momento.';

  const ficha = (v: Vehiculo) =>
    `**${nombre(v)}**\n\n- Precio: ${formatCurrency(v.precio_venta)}\n- Kilómetros: ${km(v)}\n- Motor: ${v.motorizacion ?? 'a confirmar'}\n- Caja: ${v.transmision ? formatTransmision(v.transmision) : 'a confirmar'}\n- Cuota desde: ${formatCurrency(cuotaDesde(v.precio_venta))}`;
  return `${ficha(auto)}\n\n${ficha(otro)}`;
}

/** Preguntas sobre el auto que el comprador está mirando. */
function sobreUnAuto(auto: Vehiculo, text: string): string | undefined {
  if (/compar|diferencia|versus|\bvs\b/.test(text)) return comparar(auto, text);
  if (/usado|permuta/.test(text))
    return `Sí, se puede entregar un usado como parte de pago. Cargá el valor estimado en el simulador de la ficha y mandá la consulta por WhatsApp para coordinar la tasación.`;
  if (/financ|cuota/.test(text))
    return `Para el ${nombre(auto)}: ${textoCuota(auto)}. En el simulador de la ficha podés cambiar anticipo y plazo.`;
  if (/kilomet|\bkm\b/.test(text) && !/menos de|hasta/.test(text)) return `El ${nombre(auto)} tiene ${km(auto)}.`;
  if (/motor|consumo|combustible|potencia/.test(text))
    return `Motor ${auto.motorizacion ?? 'a confirmar'}${auto.combustible ? `, ${formatCombustible(auto.combustible).toLowerCase()}` : ''}.`;
  if (/\bcaja\b|transmision|automatic|manual/.test(text))
    return `Tiene caja ${auto.transmision ? formatTransmision(auto.transmision).toLowerCase() : 'a confirmar'}.`;
  if (/este auto|sobre el|precio|cuanto (sale|cuesta|vale)|contame/.test(text))
    return `${nombre(auto)}: ${formatCurrency(auto.precio_venta)}, ${km(auto)}, motor ${auto.motorizacion ?? 'a confirmar'}. También ${textoCuota(auto)}.`;
  return undefined;
}

export function replyToCustomer(message: string, vehiculoId?: string): string {
  const text = normalize(message);
  const stock = disponibles();

  const auto = stock.find((v) => v.id === vehiculoId);
  if (auto) {
    const respuesta = sobreUnAuto(auto, text);
    if (respuesta) return respuesta;
  }

  if (/financ|cuota/.test(text)) {
    return 'Podés financiar entregando al menos el 30% (con plata, usado o ambos), hasta 48 cuotas. Las tasas de la demo son de ejemplo. Entrá a la ficha de cualquier auto para simular tu plan.';
  }
  if (/permuta|usado|visita|turno/.test(text)) {
    return 'Un asesor comercial puede coordinar permutas y visitas. Tocá el botón de WhatsApp en la ficha del auto para seguir la consulta.';
  }

  const tope = text.match(/(?:menos de|hasta)\s*\$?\s*([\d.]+)\s*(millon|palo)/);
  const topeKm = text.match(/(?:menos de|hasta)\s*([\d.]+)\s*(?:km|kilomet)/);
  const filtros: ((v: Vehiculo) => boolean)[] = [];
  if (tope) filtros.push((v) => v.precio_venta <= Number(tope[1].replace(/\./g, '')) * 1_000_000);
  if (topeKm) filtros.push((v) => v.kilometros <= Number(topeKm[1].replace(/\./g, '')));

  const porNombre = nombrados(text, stock);
  const criterio = CRITERIOS.find(([regex]) => regex.test(text));
  if (porNombre.length === 0 && criterio) filtros.push(criterio[1]);

  const barato = /barato|economic|accesible|menor precio/.test(text);
  if (porNombre.length === 0 && filtros.length === 0 && !barato) {
    return 'Puedo buscar en el stock por marca o modelo, por segmento (pickup, SUV, sedán, coupé, hatchback), por combustible, por precio o por kilómetros. Por ejemplo: "¿Tienen pickups?" o "El más económico".';
  }

  const lista = (porNombre.length > 0 ? porNombre : stock)
    .filter((v) => filtros.every((f) => f(v)))
    .sort((a, b) => a.precio_venta - b.precio_venta)
    .slice(0, barato ? 3 : 5)
    .map(linea);

  if (lista.length === 0) return 'Por ahora no tenemos unidades así en stock.';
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

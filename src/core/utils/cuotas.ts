/**
 * Financiación de ejemplo para la demo (sistema francés). La tasa es ficticia.
 */
export const TNA_EJEMPLO = 0.45;
export const ENTREGA_MINIMA = 0.3;
export const PLAZOS = [12, 24, 36, 48] as const;
export const PLAZO_MAXIMO = 48;

export function cuotaMensual(capital: number, meses: number, tna: number = TNA_EJEMPLO): number {
  if (capital <= 0 || meses <= 0) return 0;
  const i = tna / 12;
  if (i === 0) return Math.ceil(capital / meses);
  return Math.ceil((capital * i) / (1 - (1 + i) ** -meses));
}

export function entregaMinima(precio: number): number {
  return Math.ceil(precio * ENTREGA_MINIMA);
}

/** Cuota de referencia que se muestra en las tarjetas: entrega mínima y plazo máximo. */
export function cuotaDesde(precio: number): number {
  return cuotaMensual(precio - entregaMinima(precio), PLAZO_MAXIMO);
}

export interface Presupuesto {
  modo: 'contado' | 'cuotas';
  /** Modo contado: plata disponible */
  efectivo: number;
  /** Modo cuotas: cuota mensual máxima */
  cuotaMaxima: number;
  /** Valor estimado del usado que se entrega */
  usado: number;
}

export function hayPresupuesto({ modo, efectivo, cuotaMaxima, usado }: Presupuesto): boolean {
  return modo === 'contado' ? efectivo + usado > 0 : cuotaMaxima > 0;
}

export function alcanza(precio: number, p: Presupuesto): boolean {
  if (p.modo === 'contado') return precio <= p.efectivo + p.usado;
  const entrega = p.efectivo + p.usado;
  if (entrega < entregaMinima(precio)) return false;
  return cuotaMensual(precio - entrega, PLAZO_MAXIMO) <= p.cuotaMaxima;
}

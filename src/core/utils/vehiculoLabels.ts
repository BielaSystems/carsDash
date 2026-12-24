import type { TipoCombustible, TipoTransmision, TipoVehiculo } from '@/core/types/vehiculo';

const TIPOS: Record<TipoVehiculo, string> = {
  SEDAN: 'Sedán',
  SUV: 'SUV',
  PICKUP: 'Pickup',
  HATCHBACK: 'Hatchback',
  COUPE: 'Coupé',
  VAN: 'Van',
};
const COMBUSTIBLES: Record<TipoCombustible, string> = {
  NAFTA: 'Nafta',
  DIESEL: 'Diésel',
  HIBRIDO: 'Híbrido',
  ELECTRICO: 'Eléctrico',
};
const TRANSMISIONES: Record<TipoTransmision, string> = {
  MANUAL: 'Manual',
  AUTOMATICA: 'Automática',
};

export const formatTipo = (t: TipoVehiculo) => TIPOS[t] ?? t;
export const formatCombustible = (c: TipoCombustible) => COMBUSTIBLES[c] ?? c;
export const formatTransmision = (t: TipoTransmision) => TRANSMISIONES[t] ?? t;

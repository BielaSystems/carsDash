import { describe, expect, it } from 'vitest';
import { alcanza, cuotaDesde, cuotaMensual, entregaMinima } from './cuotas';

describe('cuotas', () => {
  it('calcula la cuota por sistema francés', () => {
    expect(cuotaMensual(1_000_000, 12, 0.12)).toBe(88_849);
    expect(cuotaMensual(1_200, 12, 0)).toBe(100);
    expect(cuotaMensual(0, 12)).toBe(0);
  });

  it('al contado suma efectivo y usado', () => {
    const p = { modo: 'contado' as const, efectivo: 20_000_000, usado: 5_000_000, cuotaMaxima: 0 };
    expect(alcanza(25_000_000, p)).toBe(true);
    expect(alcanza(25_000_001, p)).toBe(false);
  });

  it('en cuotas exige la entrega mínima y respeta la cuota máxima', () => {
    const precio = 20_000_000;
    const base = { modo: 'cuotas' as const, usado: 0, cuotaMaxima: cuotaDesde(precio) };
    expect(alcanza(precio, { ...base, efectivo: entregaMinima(precio) })).toBe(true);
    expect(alcanza(precio, { ...base, efectivo: entregaMinima(precio) - 1 })).toBe(false);
    expect(alcanza(precio, { ...base, efectivo: entregaMinima(precio), cuotaMaxima: 1_000 })).toBe(false);
  });
});

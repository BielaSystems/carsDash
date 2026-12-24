import { describe, expect, it } from 'vitest';
import { replyToCustomer } from './assistant';

describe('asistente de la demo', () => {
  it('responde cada sugerencia general', () => {
    expect(replyToCustomer('¿Qué hay por menos de $30 millones?')).toContain('Sandero');
    expect(replyToCustomer('¿Qué hay por menos de $30 millones?')).not.toContain('Corolla');
    expect(replyToCustomer('¿Tienen SUV o algo familiar?')).toContain('Esto es lo que tenemos');
    expect(replyToCustomer('Autos con menos de 30.000 km')).toContain('Esto es lo que tenemos');
    expect(replyToCustomer('¿Cómo son las cuotas?')).toContain('48 cuotas');
  });

  it('busca sedanes por segmento y no solo por nombre de modelo', () => {
    expect(replyToCustomer('¿Tienen algún sedán?')).toContain('Cronos');
  });

  it('responde sobre el auto que se está mirando', () => {
    expect(replyToCustomer('¿Cuántos km tiene?', 'veh-gr86')).toContain('8.500 km');
    expect(replyToCustomer('¿En cuánto me queda la cuota?', 'veh-gr86')).toContain('GR86');
    const comparacion = replyToCustomer('Comparalo con otro', 'veh-gr86');
    expect(comparacion.match(/Precio:/g)).toHaveLength(2);
  });
});

import { ENTREGA_MINIMA, PLAZO_MAXIMO, TNA_EJEMPLO } from '@/core/utils/cuotas';

export function NotaCuotas() {
  return (
    <p className="text-[11px] leading-relaxed text-stone-500">
      * Cuotas de ejemplo para la demo: TNA ficticia del {TNA_EJEMPLO * 100}%, entrega mínima del{' '}
      {ENTREGA_MINIMA * 100}% y hasta {PLAZO_MAXIMO} meses. No es una oferta de crédito.
    </p>
  );
}

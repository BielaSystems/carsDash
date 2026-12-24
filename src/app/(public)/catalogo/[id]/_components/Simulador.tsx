'use client';

import { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { MontoInput } from '@/components/shared/MontoInput';
import { NotaCuotas } from '@/components/shared/NotaCuotas';
import { urlWhatsApp } from '@/core/demo/contacto';
import type { Vehiculo } from '@/core/types/vehiculo';
import { cuotaMensual, entregaMinima, PLAZOS } from '@/core/utils/cuotas';
import { formatCurrency } from '@/core/utils/finance';

export function Simulador({ vehiculo: v }: { vehiculo: Vehiculo }) {
  const precio = v.precio_venta;
  const minimo = entregaMinima(precio);
  const [anticipo, setAnticipo] = useState(minimo);
  const [usado, setUsado] = useState(0);
  const [meses, setMeses] = useState<number>(36);

  const entrega = anticipo + usado;
  const aFinanciar = Math.max(0, precio - entrega);
  const falta = aFinanciar > 0 ? Math.max(0, minimo - entrega) : 0;
  const cuota = cuotaMensual(aFinanciar, meses);

  const plan =
    falta > 0
      ? ''
      : aFinanciar === 0
        ? ' Pensaba pagarlo sin financiar.'
        : ` Simulé: anticipo ${formatCurrency(anticipo)} y ${meses} cuotas de ${formatCurrency(cuota)}.`;
  const mensaje = `Hola! Quiero consultar por el ${v.marca} ${v.modelo} ${v.anio} (${formatCurrency(precio)}).${plan}${
    usado ? ` Entrego un usado que estimo en ${formatCurrency(usado)}.` : ''
  }`;

  return (
    <div className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5">
      <h2 className="text-base font-bold text-stone-900">Armá tu forma de pago</h2>

      <div className="grid gap-3 sm:grid-cols-2">
        <MontoInput label="Anticipo" value={anticipo} onChange={setAnticipo} placeholder="0" />
        <MontoInput label="Mi usado (valor aprox.)" value={usado} onChange={setUsado} placeholder="0" />
      </div>

      <div className="space-y-1.5">
        <span className="block text-xs font-semibold text-stone-500">Plazo</span>
        <div className="grid grid-cols-4 gap-2" role="group" aria-label="Plazo en meses">
          {PLAZOS.map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={meses === n}
              onClick={() => setMeses(n)}
              className={`cursor-pointer rounded-lg border py-2 text-sm font-semibold ${
                meses === n ? 'border-orange-700 bg-orange-50 text-orange-800' : 'border-stone-300 text-stone-600'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-stone-100 p-4" aria-live="polite">
        {falta > 0 ? (
          <p className="text-sm text-stone-700">
            Para financiar este auto faltan <strong>{formatCurrency(falta)}</strong> de entrega.
          </p>
        ) : aFinanciar === 0 ? (
          <p className="text-sm font-semibold text-stone-800">Con eso lo pagás completo, sin cuotas.</p>
        ) : (
          <>
            <p className="text-2xl font-black text-stone-950">
              {meses} cuotas de {formatCurrency(cuota)}
            </p>
            <p className="text-xs text-stone-500">Financiás {formatCurrency(aFinanciar)}*</p>
          </>
        )}
      </div>

      <a
        href={urlWhatsApp(mensaje)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 rounded-xl bg-orange-700 px-6 py-4 text-sm font-bold text-white hover:bg-orange-800"
      >
        <MessageSquare className="h-5 w-5" />
        Consultar por WhatsApp
      </a>
      <NotaCuotas />
    </div>
  );
}

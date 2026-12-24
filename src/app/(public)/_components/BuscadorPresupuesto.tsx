'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MontoInput } from '@/components/shared/MontoInput';
import { NotaCuotas } from '@/components/shared/NotaCuotas';
import { VehiculoCard } from '@/components/shared/VehiculoCard';
import type { Vehiculo } from '@/core/types/vehiculo';
import { alcanza, hayPresupuesto, type Presupuesto } from '@/core/utils/cuotas';
import { formatCurrency } from '@/core/utils/finance';

const INICIAL: Presupuesto = { modo: 'contado', efectivo: 0, cuotaMaxima: 0, usado: 0 };
const POR_PAGINA = 9;

export function BuscadorPresupuesto({ vehiculos }: { vehiculos: Vehiculo[] }) {
  const [p, setP] = useState<Presupuesto>(INICIAL);
  const [conUsado, setConUsado] = useState(false);
  const [visibles, setVisibles] = useState(POR_PAGINA);

  const cambiar = (cambios: Partial<Presupuesto>) => {
    setP((prev) => ({ ...prev, ...cambios }));
    setVisibles(POR_PAGINA);
  };

  const activo = hayPresupuesto(p);
  // Con presupuesto cargado, primero lo mejor que alcanza
  const resultados = activo
    ? vehiculos.filter((v) => alcanza(v.precio_venta, p)).sort((a, b) => b.precio_venta - a.precio_venta)
    : vehiculos;
  const masBarato = Math.min(...vehiculos.map((v) => v.precio_venta));

  return (
    <div className="space-y-8">
      <section className="space-y-5">
        <h1 className="text-3xl font-black tracking-tight text-stone-950 sm:text-5xl">
          ¿Cuánto querés gastar?
        </h1>

        <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 inline-flex rounded-xl bg-stone-100 p-1" role="group" aria-label="Forma de pago">
            {(['contado', 'cuotas'] as const).map((modo) => (
              <button
                key={modo}
                type="button"
                aria-pressed={p.modo === modo}
                onClick={() => cambiar({ modo })}
                className={`cursor-pointer rounded-lg px-4 py-1.5 text-sm font-semibold ${
                  p.modo === modo ? 'bg-white text-stone-950 shadow-sm' : 'text-stone-500'
                }`}
              >
                {modo === 'contado' ? 'De contado' : 'En cuotas'}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <MontoInput
              label={p.modo === 'contado' ? 'Tengo' : 'Puedo adelantar'}
              value={p.efectivo}
              onChange={(efectivo) => cambiar({ efectivo })}
              placeholder="30.000.000"
            />
            {p.modo === 'cuotas' && (
              <MontoInput
                label="Cuota máxima por mes"
                value={p.cuotaMaxima}
                onChange={(cuotaMaxima) => cambiar({ cuotaMaxima })}
                placeholder="900.000"
              />
            )}
            {conUsado && (
              <MontoInput
                label="Mi usado vale aprox."
                value={p.usado}
                onChange={(usado) => cambiar({ usado })}
                placeholder="10.000.000"
              />
            )}
          </div>

          <label className="mt-4 flex w-fit cursor-pointer items-center gap-2 text-sm font-medium text-stone-700">
            <input
              type="checkbox"
              checked={conUsado}
              onChange={(e) => {
                setConUsado(e.target.checked);
                if (!e.target.checked) cambiar({ usado: 0 });
              }}
              className="h-4 w-4 accent-orange-700"
            />
            Entrego mi usado
          </label>
        </div>
      </section>

      <section className="space-y-5" aria-live="polite">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-bold text-stone-900">
            {activo
              ? `Te alcanza para ${resultados.length} ${resultados.length === 1 ? 'auto' : 'autos'}`
              : 'Últimos ingresos'}
          </h2>
          <Link href="/catalogo" className="flex items-center gap-1 text-sm font-semibold text-orange-700 hover:underline">
            Ver todo el catálogo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {resultados.length === 0 ? (
          <p className="rounded-2xl border border-stone-200 bg-white p-8 text-center text-sm text-stone-600">
            Todavía no llegamos con ese presupuesto. La unidad más accesible sale {formatCurrency(masBarato)}
            {p.modo === 'cuotas' && '; probá subir el adelanto o la cuota'}.
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resultados.slice(0, visibles).map((v) => (
              <VehiculoCard key={v.id} vehiculo={v} />
            ))}
          </div>
        )}

        {resultados.length > visibles && (
          <button
            type="button"
            onClick={() => setVisibles(visibles + POR_PAGINA)}
            className="mx-auto block cursor-pointer rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 hover:bg-stone-100"
          >
            Ver más
          </button>
        )}
        <NotaCuotas />
      </section>
    </div>
  );
}

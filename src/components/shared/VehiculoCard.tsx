import Image from 'next/image';
import Link from 'next/link';
import type { Vehiculo } from '@/core/types/vehiculo';
import { formatCurrency } from '@/core/utils/finance';
import { cuotaDesde } from '@/core/utils/cuotas';
import { formatCombustible, formatTransmision } from '@/core/utils/vehiculoLabels';

export function VehiculoCard({ vehiculo: v }: { vehiculo: Vehiculo }) {
  const detalles = [
    v.kilometros === 0 ? '0 km' : `${v.kilometros.toLocaleString('es-AR')} km`,
    v.transmision && formatTransmision(v.transmision),
    v.combustible && formatCombustible(v.combustible),
  ].filter(Boolean);

  return (
    <Link
      href={`/catalogo/${v.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-orange-700"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
        {v.imagenes?.length ? (
          <Image
            src={v.imagenes[0]}
            alt={`${v.marca} ${v.modelo} ${v.anio}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs font-semibold text-stone-400">
            Sin foto disponible
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="text-base font-bold leading-snug text-stone-900">
          {v.marca} {v.modelo} <span className="font-medium text-stone-500">{v.anio}</span>
        </h3>
        <p className="text-xs text-stone-500">{detalles.join(' · ')}</p>
        <div className="mt-auto pt-3">
          <p className="text-xl font-black text-stone-950">{formatCurrency(v.precio_venta)}</p>
          <p className="text-xs font-semibold text-orange-700">
            o cuotas desde {formatCurrency(cuotaDesde(v.precio_venta))}/mes*
          </p>
        </div>
      </div>
    </Link>
  );
}

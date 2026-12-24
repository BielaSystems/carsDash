import React from 'react';
import { AlertCircle } from 'lucide-react';
import { NotaCuotas } from '@/components/shared/NotaCuotas';
import { VehiculoCard } from '@/components/shared/VehiculoCard';
import { Vehiculo } from '@/core/types/vehiculo';

interface CatalogoGridProps {
  vehiculos: Vehiculo[];
  loading: boolean;
  error: string | null;
  handleClearFilters: () => void;
}

export function CatalogoGrid({ vehiculos, loading, error, handleClearFilters }: CatalogoGridProps) {
  if (loading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-2xl border border-stone-100 bg-white p-4 h-[380px] space-y-4"
          >
            <div className="bg-stone-200 rounded-xl h-48 w-full" />
            <div className="h-5 bg-stone-200 rounded w-2/3" />
            <div className="h-4 bg-stone-200 rounded w-1/2" />
            <div className="h-8 bg-stone-200 rounded w-full mt-4" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700 flex items-start gap-3">
        <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold block mb-0.5">Error en catálogo</span>
          {error}
        </div>
      </div>
    );
  }

  if (vehiculos.length === 0) {
    return (
      <div className="rounded-2xl border border-stone-200 bg-white py-16 px-4 text-center">
        <p className="text-stone-400 text-sm mb-2">
          No se encontraron vehículos disponibles con los filtros seleccionados.
        </p>
        <button
          onClick={handleClearFilters}
          className="text-xs text-orange-700 font-bold hover:underline"
        >
          Limpiar todos los filtros
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {vehiculos.map((v) => (
          <VehiculoCard key={v.id} vehiculo={v} />
        ))}
      </div>
      <NotaCuotas />
    </div>
  );
}

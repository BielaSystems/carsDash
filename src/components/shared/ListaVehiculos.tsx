'use client';

import { useEffect, useRef, useState } from 'react';
import { VehiculoCard } from '@/components/shared/VehiculoCard';
import type { Vehiculo } from '@/core/types/vehiculo';

const POR_TANDA = 6;

/** Grilla de autos con scroll infinito: agrega una tanda al acercarse al final. */
export function ListaVehiculos({ vehiculos }: { vehiculos: Vehiculo[] }) {
  const [visibles, setVisibles] = useState(POR_TANDA);
  const finRef = useRef<HTMLDivElement>(null);
  const quedan = visibles < vehiculos.length;

  // Se vuelve a observar tras cada tanda: si el final sigue a la vista, carga otra
  useEffect(() => {
    const fin = finRef.current;
    if (!fin) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisibles((n) => n + POR_TANDA);
      },
      { rootMargin: '300px' }
    );
    observer.observe(fin);
    return () => observer.disconnect();
  }, [visibles, quedan]);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {vehiculos.slice(0, visibles).map((v) => (
          <VehiculoCard key={v.id} vehiculo={v} />
        ))}
      </div>
      {quedan && (
        <div ref={finRef} role="status" className="py-4 text-center text-sm text-stone-500">
          Cargando más autos…
        </div>
      )}
    </>
  );
}

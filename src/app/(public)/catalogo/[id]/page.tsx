'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { supabase } from '@/core/services/supabase';
import { Vehiculo } from '@/core/types/vehiculo';
import { ArrowLeft, Calendar, Gauge, Sparkles, ShieldCheck, AlertCircle, BadgeCheck, Car, Fuel, Sliders, Cpu } from 'lucide-react';
import Link from 'next/link';
import { MarkdownRenderer } from '@/core/components/MarkdownRenderer';
import { abrirChat } from '@/core/types/chat';
import { formatCombustible, formatTipo, formatTransmision } from '@/core/utils/vehiculoLabels';
import { Simulador } from './_components/Simulador';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function DetalleVehiculoPage({ params }: PageProps) {
  const { id } = React.use(params);
  const [vehiculo, setVehiculo] = useState<Vehiculo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  useEffect(() => {
    async function fetchVehiculo() {
      try {
        setLoading(true);
        setError(null);
        
        const { data, error: dbError } = await supabase
          .from('vehiculos')
          .select('*')
          .eq('id', id)
          .single();

        if (dbError) throw dbError;
        setVehiculo(data);
      } catch (err: unknown) {
        console.error('Error fetching vehiculo detail:', err);
        setError('No se pudo encontrar la información de este vehículo.');
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchVehiculo();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="py-12 space-y-8 animate-pulse">
        <div className="h-6 bg-stone-200 rounded w-24" />
        <div className="grid gap-8 md:grid-cols-2">
          <div className="h-96 bg-stone-200 rounded-3xl" />
          <div className="space-y-4">
            <div className="h-8 bg-stone-200 rounded w-3/4" />
            <div className="h-6 bg-stone-200 rounded w-1/3" />
            <div className="h-20 bg-stone-200 rounded w-full" />
            <div className="h-12 bg-stone-200 rounded w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !vehiculo) {
    return (
      <div className="py-12 text-center max-w-md mx-auto space-y-4">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold text-stone-900">Vehículo no encontrado</h2>
        <p className="text-stone-500 text-sm">{error || 'El vehículo solicitado no existe o no está disponible.'}</p>
        <Link
          href="/catalogo"
          className="inline-flex items-center gap-2 rounded-xl bg-orange-700 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-orange-800 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al Catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="py-4 space-y-6">
      {/* Botón de volver */}
      <div>
        <Link
          href="/catalogo"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-600 hover:text-orange-700 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al catálogo
        </Link>
      </div>

      {/* Detalle del Vehículo */}
      <div className="grid items-start gap-8 lg:grid-cols-[3fr_2fr]">
        {/* Galería / Imagen */}
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-3xl border border-stone-200 bg-stone-100 shadow-sm aspect-[4/3]">
            {vehiculo.imagenes && vehiculo.imagenes.length > 0 ? (
              <Image
                src={vehiculo.imagenes[activeImgIndex]}
                alt={`${vehiculo.marca} ${vehiculo.modelo}`}
                fill
                priority
                className="object-cover transition-all duration-300 animate-in fade-in"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-stone-400 text-sm font-semibold bg-gradient-to-br from-stone-50 to-stone-100">
                Sin foto disponible
              </div>
            )}
          </div>

          {/* Miniaturas */}
          {vehiculo.imagenes && vehiculo.imagenes.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-stone-200">
              {vehiculo.imagenes.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImgIndex(idx)}
                  className={`relative h-16 w-24 flex-shrink-0 rounded-xl overflow-hidden border-2 bg-stone-50 transition-all cursor-pointer ${
                    idx === activeImgIndex
                      ? 'border-orange-700 ring-2 ring-orange-100 scale-102'
                      : 'border-transparent opacity-60 hover:opacity-100 hover:scale-101'
                  }`}
                >
                  <Image src={img} alt={`${vehiculo.marca} ${vehiculo.modelo} miniatura ${idx + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Especificaciones y Botón de WhatsApp */}
        <div className="flex flex-col space-y-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/10">
                {vehiculo.estado}
              </span>
              <h1 className="text-3xl font-extrabold text-stone-900 leading-tight md:text-4xl">
                {vehiculo.marca} {vehiculo.modelo} <span className="font-semibold text-stone-500">{vehiculo.anio}</span>
              </h1>
            </div>

            {/* Características rápidas */}
            <div className="flex flex-wrap gap-4 py-2">
              <div className="flex items-center gap-2 text-stone-600 text-sm bg-stone-100/60 rounded-xl px-3.5 py-2">
                <Calendar className="h-4 w-4 text-orange-700" />
                <div>
                  <span className="text-[10px] text-stone-400 font-bold block uppercase tracking-wider">Año</span>
                  <span className="font-bold">{vehiculo.anio}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-stone-600 text-sm bg-stone-100/60 rounded-xl px-3.5 py-2">
                <Gauge className="h-4 w-4 text-orange-700" />
                <div>
                  <span className="text-[10px] text-stone-400 font-bold block uppercase tracking-wider">Kilómetros</span>
                  <span className="font-bold">{vehiculo.kilometros.toLocaleString('es-AR')} km</span>
                </div>
              </div>
              {vehiculo.tipo && (
                <div className="flex items-center gap-2 text-stone-600 text-sm bg-stone-100/60 rounded-xl px-3.5 py-2">
                  <Car className="h-4 w-4 text-orange-700" />
                  <div>
                    <span className="text-[10px] text-stone-400 font-bold block uppercase tracking-wider">Tipo</span>
                    <span className="font-bold">{formatTipo(vehiculo.tipo)}</span>
                  </div>
                </div>
              )}
              {vehiculo.combustible && (
                <div className="flex items-center gap-2 text-stone-600 text-sm bg-stone-100/60 rounded-xl px-3.5 py-2">
                  <Fuel className="h-4 w-4 text-orange-700" />
                  <div>
                    <span className="text-[10px] text-stone-400 font-bold block uppercase tracking-wider">Combustible</span>
                    <span className="font-bold">{formatCombustible(vehiculo.combustible)}</span>
                  </div>
                </div>
              )}
              {vehiculo.transmision && (
                <div className="flex items-center gap-2 text-stone-600 text-sm bg-stone-100/60 rounded-xl px-3.5 py-2">
                  <Sliders className="h-4 w-4 text-orange-700" />
                  <div>
                    <span className="text-[10px] text-stone-400 font-bold block uppercase tracking-wider">Transmisión</span>
                    <span className="font-bold">{formatTransmision(vehiculo.transmision)}</span>
                  </div>
                </div>
              )}
              {vehiculo.motorizacion && (
                <div className="flex items-center gap-2 text-stone-600 text-sm bg-stone-100/60 rounded-xl px-3.5 py-2">
                  <Cpu className="h-4 w-4 text-orange-700" />
                  <div>
                    <span className="text-[10px] text-stone-400 font-bold block uppercase tracking-wider">Motorización</span>
                    <span className="font-bold">{vehiculo.motorizacion}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Precio */}
            <div className="bg-stone-50 rounded-2xl border border-stone-200/60 p-5">
              <span className="text-xs text-stone-400 font-bold uppercase tracking-wider block mb-1">Precio de contado</span>
              <span className="text-3xl font-black text-stone-950">${vehiculo.precio_venta.toLocaleString('es-AR')}</span>
            </div>

            {/* Garantías o Info extra */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-center gap-2 text-stone-600 text-xs">
                <BadgeCheck className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                <span>Documentación lista para transferir y al día</span>
              </div>
              <div className="flex items-center gap-2 text-stone-600 text-xs">
                <ShieldCheck className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                <span>Garantía de motor y caja de cambios por 3 meses</span>
              </div>
            </div>
          </div>

          <Simulador key={vehiculo.id} vehiculo={vehiculo} />

          <div className="flex flex-wrap gap-2">
            {[
              ['Preguntar sobre este auto', 'Contame sobre este auto'],
              ['Compararlo con otro', 'Comparalo con otro'],
            ].map(([texto, pregunta]) => (
              <button
                key={texto}
                type="button"
                onClick={() => abrirChat(pregunta)}
                className="flex cursor-pointer items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 hover:bg-stone-100"
              >
                <Sparkles className="h-4 w-4 text-orange-700" />
                {texto}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sección de Descripción de Ancho Completo */}
      {vehiculo.descripcion && (
        <div className="rounded-3xl border border-stone-200 bg-white p-6 md:p-8 shadow-sm space-y-3.5 animate-in fade-in duration-300">
          <h2 className="text-lg font-bold text-stone-900 tracking-tight">Descripción y Detalles Destacados</h2>
          <MarkdownRenderer content={vehiculo.descripcion} className="text-stone-600 text-sm md:text-base font-medium" />
        </div>
      )}
    </div>
  );
}

import { supabase } from '@/core/services/supabase';
import { urlWhatsApp } from '@/core/demo/contacto';
import { BuscadorPresupuesto } from './_components/BuscadorPresupuesto';

export default async function LandingPage() {
  const { data: vehiculos } = await supabase
    .from('vehiculos')
    .select('*')
    .eq('estado', 'Disponible')
    .order('creado_en', { ascending: false });

  return (
    <div className="space-y-16">
      <BuscadorPresupuesto vehiculos={vehiculos ?? []} />

      <section className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-stone-900 p-8 text-white md:flex-row md:items-center">
        <div className="max-w-xl space-y-2">
          <h2 className="text-2xl font-bold">¿Querés vender o entregar tu usado?</h2>
          <p className="text-sm leading-relaxed text-stone-300">
            Contanos qué auto tenés y coordinamos la tasación.
          </p>
        </div>
        <a
          href={urlWhatsApp('Hola! Quiero tasar mi usado en AutomotoresSalas.')}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-xl bg-orange-700 px-6 py-3.5 text-sm font-semibold hover:bg-orange-800"
        >
          Tasar mi usado
        </a>
      </section>
    </div>
  );
}

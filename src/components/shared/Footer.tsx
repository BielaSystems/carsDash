import Link from 'next/link';
import { Car, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACTO } from '@/core/demo/contacto';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-stone-200 bg-stone-50 mt-auto">
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 text-sm text-stone-600 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-700 text-white">
                <Car className="h-4 w-4" />
              </div>
              <span className="font-bold text-stone-800">
                Automotores<span className="text-orange-700">Salas</span>
              </span>
            </div>
            <p className="text-xs text-stone-500">Concesionaria de ejemplo. Los datos de contacto son ficticios.</p>
          </div>

          <div className="space-y-2">
            <h2 className="font-bold text-stone-900">Visitanos</h2>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              {CONTACTO.direccion}
            </p>
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                {CONTACTO.horarios.map((h) => (
                  <p key={h}>{h}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="font-bold text-stone-900">Contacto</h2>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" />
              {CONTACTO.telefono}
            </p>
            <p className="flex items-center gap-2 break-all">
              <Mail className="h-4 w-4 shrink-0" />
              {CONTACTO.email}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-stone-200 pt-6 text-xs text-stone-500 md:flex-row">
          <p>&copy; {new Date().getFullYear()} AutomotoresSalas. Todos los derechos reservados.</p>
          <a href="/autos/CREDITS.md" className="hover:text-orange-700">
            Créditos de las fotos
          </a>
          <Link href="/login" className="hover:text-orange-700">
            Acceso Staff
          </Link>
        </div>
      </div>
    </footer>
  );
}

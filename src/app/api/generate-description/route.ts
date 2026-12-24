import { NextResponse } from 'next/server';
import { describeVehicle } from '@/core/demo/assistant';

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const { borrador, marca, modelo, anio, motorizacion } = body ?? {};

  if (!marca || !modelo || !anio) {
    return NextResponse.json(
      { error: 'Faltan parámetros requeridos. Marca, modelo y año son necesarios para consultar la ficha técnica.' },
      { status: 400 }
    );
  }

  return NextResponse.json({
    description: describeVehicle({ marca, modelo, anio: Number(anio), motorizacion, borrador }),
  });
}

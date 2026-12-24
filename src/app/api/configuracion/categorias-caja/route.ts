import { readOnlyResponse } from '@/core/demo/readOnly';
import { NextResponse } from 'next/server';
import { supabase } from '@/core/services/supabase';

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('categorias_caja')
      .select('*')
      .order('nombre', { ascending: true });

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error: unknown) {
    console.error('Error fetching categories API:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Error al obtener las categorías.' },
      { status: 500 }
    );
  }
}

export async function POST() {
  return readOnlyResponse();
}

import { readOnlyResponse } from '@/core/demo/readOnly';
import { NextResponse } from 'next/server';
import { supabase } from '@/core/services/supabase';

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('roles')
      .select('*')
      .order('nombre', { ascending: true });

    if (error) throw error;

    return NextResponse.json(data);
  } catch (error: unknown) {
    console.error('Error fetching roles API:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Error al obtener los roles.' },
      { status: 500 }
    );
  }
}

export async function POST() {
  return readOnlyResponse();
}

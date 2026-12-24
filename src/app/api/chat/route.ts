import { NextResponse } from 'next/server';
import { replyToCustomer } from '@/core/demo/assistant';
import type { Message } from '@/core/types/chat';

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const messages: Message[] = Array.isArray(body?.messages) ? body.messages : [];
  const last = messages.at(-1)?.content;

  if (typeof last !== 'string') {
    return NextResponse.json(
      { error: 'Formato de petición inválido. Se requiere un arreglo de "messages".' },
      { status: 400 }
    );
  }

  return NextResponse.json({ response: replyToCustomer(last, typeof body.vehiculoId === 'string' ? body.vehiculoId : undefined) });
}

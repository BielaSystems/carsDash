import { NextResponse } from 'next/server';
import { READ_ONLY_MESSAGE } from './config';

export function readOnlyResponse() {
  return NextResponse.json({ error: READ_ONLY_MESSAGE }, { status: 403 });
}

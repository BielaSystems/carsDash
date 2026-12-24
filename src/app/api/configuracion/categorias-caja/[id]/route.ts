import { readOnlyResponse } from '@/core/demo/readOnly';

export async function PUT() {
  return readOnlyResponse();
}

export async function DELETE() {
  return readOnlyResponse();
}

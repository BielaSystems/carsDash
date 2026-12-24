import { readOnlyResponse } from '@/core/demo/readOnly';

export async function POST() {
  return readOnlyResponse();
}

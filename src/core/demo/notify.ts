import { READ_ONLY_EVENT } from './config';

// Muestra el aviso de solo lectura cuando una ruta de API rechaza una escritura
export function notifyIfReadOnly(response: Response) {
  if (response.status === 403) window.dispatchEvent(new CustomEvent(READ_ONLY_EVENT));
}

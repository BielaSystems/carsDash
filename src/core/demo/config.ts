export const READ_ONLY_MESSAGE = 'Modo demo: el sistema es de solo lectura, no se guardan cambios.';
export const READ_ONLY_EVENT = 'demo:solo-lectura';
export const SESSION_COOKIE = 'demo_session';

export const DEMO_USERS = [
  {
    email: 'admin@demo.com',
    password: 'demo1234',
    rol: 'Administrador',
    detalle: 'Acceso a todos los módulos',
  },
  {
    email: 'vendedor@demo.com',
    password: 'demo1234',
    rol: 'Vendedor',
    detalle: 'Sin Finanzas ni Ajustes',
  },
] as const;

export type DemoUser = (typeof DEMO_USERS)[number];

export function findUserByRole(rol: string | undefined): DemoUser | undefined {
  return DEMO_USERS.find((u) => u.rol === rol);
}

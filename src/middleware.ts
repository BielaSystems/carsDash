import { NextResponse, type NextRequest } from 'next/server';
import { SESSION_COOKIE, findUserByRole } from '@/core/demo/config';

export function middleware(request: NextRequest) {
  const user = findUserByRole(request.cookies.get(SESSION_COOKIE)?.value);
  const url = request.nextUrl.clone();

  // Si no hay usuario y se intenta acceder a rutas privadas
  if (!user && url.pathname.startsWith('/dashboard')) {
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }

  // Si hay usuario y se intenta acceder a /login, redirigir al dashboard
  if (user && url.pathname === '/login') {
    url.pathname = '/dashboard';
    return NextResponse.redirect(url);
  }

  // Control de Acceso Basado en Roles (RBAC)
  if (user?.rol === 'Vendedor') {
    const isFinanzas = url.pathname.startsWith('/dashboard/finanzas');
    const isConfiguracion = url.pathname.startsWith('/dashboard/configuracion');

    if (isFinanzas || isConfiguracion) {
      url.pathname = '/dashboard/inventario';
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/login'
  ],
};

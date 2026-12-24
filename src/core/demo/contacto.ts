/** Datos de contacto ficticios de la demo. */
export const CONTACTO = {
  whatsapp: '5491100000000',
  telefono: '+54 9 11 0000-0000',
  email: 'ventas@automotoressalas.example',
  direccion: 'Av. de Ejemplo 1234, San Justo, Buenos Aires',
  horarios: ['Lunes a viernes de 9 a 19 h', 'Sábados de 9 a 13 h'],
} as const;

export function urlWhatsApp(mensaje: string): string {
  return `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

/**
 * Datos ficticios de la demo. Las fechas son relativas al día actual para que
 * el dashboard y las finanzas siempre tengan actividad reciente.
 */
import type { Empleado, Role } from '@/core/types/empleado';
import type { Transaccion } from '@/core/types/transaccion';
import type { TipoCombustible, TipoTransmision, TipoVehiculo, Vehiculo, VehiculoEstado } from '@/core/types/vehiculo';

const now = new Date();

// Día `day` de hace `monthsAgo` meses, sin pasarse nunca de hoy
function date(monthsAgo: number, day: number): string {
  const d = new Date(now.getFullYear(), now.getMonth() - monthsAgo, day, 11, 0);
  return (d > now ? new Date(now.getTime() - (31 - day) * 60_000) : d).toISOString();
}

const millones = (n: number) => Math.round(n * 1_000_000);

// --- Roles y equipo ---

const roles: Role[] = ['Administrador', 'Vendedor', 'Mecánico', 'Administrativo'].map((nombre, i) => ({
  id: `rol-${i + 1}`,
  nombre,
  creado_en: date(36, 1),
}));

function empleado(
  id: string,
  nombre: string,
  rol: number,
  tipo_remuneracion: Empleado['tipo_remuneracion'],
  sueldo_fijo: number,
  porcentaje_comision: number,
  altaMonthsAgo: number,
  bajaMonthsAgo?: number
): Empleado {
  const alta = date(altaMonthsAgo, 1);
  return {
    id,
    nombre,
    rol_id: `rol-${rol}`,
    tipo_remuneracion,
    sueldo_fijo,
    porcentaje_comision,
    dia_cobro: 5,
    activo: bajaMonthsAgo === undefined,
    fecha_ingreso: alta.slice(0, 10),
    fecha_alta: alta,
    fecha_baja: bajaMonthsAgo === undefined ? null : date(bajaMonthsAgo, 28),
    creado_en: alta,
  };
}

const empleados: Empleado[] = [
  empleado('emp-1', 'Carla Benítez', 1, 'FIJO', 2_400_000, 0, 34),
  empleado('emp-2', 'Julián Ferreyra', 2, 'MIXTO', 1_100_000, 1.5, 22),
  empleado('emp-3', 'Micaela Sosa', 2, 'MIXTO', 1_100_000, 1.5, 15),
  empleado('emp-4', 'Nicolás Arce', 2, 'COMISION', 0, 3, 9),
  empleado('emp-5', 'Héctor Villalba', 3, 'FIJO', 1_450_000, 0, 28),
  empleado('emp-6', 'Rocío Medina', 4, 'FIJO', 1_300_000, 0, 30, 4),
];

// --- Inventario ---

type Ficha = [
  marca: string,
  modelo: string,
  anio: number,
  precio: number,
  kilometros: number,
  tipo: TipoVehiculo,
  combustible: TipoCombustible,
  transmision: TipoTransmision,
  motorizacion: string,
  resumen: string,
];

const fichas: Record<string, Ficha> = {
  rs3new: ['Audi', 'RS3 Sedán', 2026, 165, 0, 'SEDAN', 'NAFTA', 'AUTOMATICA', '2.5 TFSI quattro 400 CV', 'Cinco cilindros, tracción integral y 0 km. Entrega inmediata.'],
  gr86: ['Toyota', 'GR86', 2024, 72, 8_500, 'COUPE', 'NAFTA', 'MANUAL', '2.4 bóxer 234 CV', 'Coupé de propulsión trasera y caja manual, muy poco uso.'],
  tacoma: ['Toyota', 'Tacoma TRD', 2024, 89, 14_000, 'PICKUP', 'NAFTA', 'AUTOMATICA', '2.4 turbo 4x4 278 CV', 'Pickup importada con paquete TRD, lista para salir del asfalto.'],
  rs3used: ['Audi', 'RS3 Sportback', 2019, 98, 41_000, 'HATCHBACK', 'NAFTA', 'AUTOMATICA', '2.5 TFSI quattro 400 CV', 'Usado seleccionado con historial de service completo.'],
  corolla: ['Toyota', 'Corolla XEI', 2022, 31, 46_000, 'SEDAN', 'NAFTA', 'AUTOMATICA', '2.0 Dynamic Force CVT', 'El sedán de siempre: confiable y económico de mantener.'],
  sandero: ['Renault', 'Sandero RS', 2019, 22, 63_000, 'HATCHBACK', 'NAFTA', 'MANUAL', '2.0 16v 145 CV', 'Puesta a punto deportiva y caja de seis marchas.'],
  hilux: ['Toyota', 'Hilux SRV', 2021, 52, 72_000, 'PICKUP', 'DIESEL', 'AUTOMATICA', '2.8 TDI 4x4 204 CV', 'Doble cabina, ideal para campo y ciudad.'],
  amarok: ['Volkswagen', 'Amarok V6', 2023, 58, 55_000, 'PICKUP', 'DIESEL', 'AUTOMATICA', '3.0 V6 TDI 258 CV', 'La pickup mediana con más empuje de su generación.'],
  raptor: ['Ford', 'Ranger Wildtrak', 2024, 68, 11_000, 'PICKUP', 'DIESEL', 'AUTOMATICA', '3.0 V6 TDI 4x4', 'Versión aventurera con modos off-road.'],
  golf: ['Volkswagen', 'Golf Highline', 2018, 28, 68_000, 'HATCHBACK', 'NAFTA', 'AUTOMATICA', '1.4 TSI 150 CV', 'Hatch mediano equipado, con caja DSG.'],
  p208: ['Peugeot', '208 GT', 2023, 24, 28_000, 'HATCHBACK', 'NAFTA', 'AUTOMATICA', '1.6 16v', 'Urbano, equipado y con techo panorámico.'],
  cronos: ['Fiat', 'Cronos Precision', 2023, 21, 34_000, 'SEDAN', 'NAFTA', 'MANUAL', '1.3 GSE', 'Baúl generoso y consumo bajo.'],
  m2: ['BMW', 'M2', 2024, 150, 6_200, 'COUPE', 'NAFTA', 'AUTOMATICA', '3.0 biturbo 460 CV', 'Seis en línea y propulsión trasera.'],
  mustang: ['Ford', 'Mustang GT', 2019, 85, 29_000, 'COUPE', 'NAFTA', 'AUTOMATICA', '5.0 V8 Coyote', 'V8 atmosférico, escape deportivo original.'],
  yaris: ['Toyota', 'GR Yaris', 2023, 88, 9_800, 'HATCHBACK', 'NAFTA', 'MANUAL', '1.6 turbo AWD', 'Nacido del rally, unidad de colección.'],
  civic: ['Honda', 'Civic Type R', 2024, 92, 4_300, 'HATCHBACK', 'NAFTA', 'MANUAL', '2.0 VTEC Turbo', 'Prácticamente nuevo, sin modificaciones.'],
  cross: ['Toyota', 'Corolla Cross Hybrid', 2023, 42, 31_000, 'SUV', 'HIBRIDO', 'AUTOMATICA', '1.8 híbrido', 'SUV híbrido de consumo urbano muy bajo.'],
  tesla: ['Tesla', 'Model 3', 2024, 65, 38_000, 'SEDAN', 'ELECTRICO', 'AUTOMATICA', 'Motor eléctrico Long Range', '100% eléctrico, batería en excelente estado.'],
  kangoo: ['Renault', 'Kangoo', 2022, 27, 59_000, 'VAN', 'DIESEL', 'MANUAL', '1.5 dCi', 'Utilitario listo para trabajar.'],
  taos: ['Volkswagen', 'Taos Highline', 2022, 40, 44_000, 'SUV', 'NAFTA', 'AUTOMATICA', '1.4 TSI 150 CV', 'SUV familiar, muy espacioso.'],
  wrx: ['Subaru', 'WRX', 2022, 68, 22_000, 'SEDAN', 'NAFTA', 'MANUAL', '2.4 turbo AWD', 'Tracción integral simétrica y motor bóxer.'],
  kwid: ['Renault', 'Kwid Iconic', 2024, 15, 0, 'HATCHBACK', 'NAFTA', 'MANUAL', '1.0 SCe', '0 km, el primer auto ideal.'],
};

const vehiculos: Vehiculo[] = [];
const transacciones: Transaccion[] = [];

function vehiculo(id: string, ficha: string, estado: VehiculoEstado, creado_en: string): Vehiculo {
  const [marca, modelo, anio, precio, kilometros, tipo, combustible, transmision, motorizacion, resumen] = fichas[ficha];
  const item: Vehiculo = {
    id,
    marca,
    modelo,
    anio,
    precio_venta: millones(precio),
    precio_compra: millones(precio * 0.85),
    kilometros,
    estado,
    imagenes: [`/autos/${ficha}.jpg`],
    descripcion: `${resumen}\n\n- **Motorización:** ${motorizacion}\n- **Kilometraje:** ${kilometros === 0 ? '0 km' : `${kilometros.toLocaleString('es-AR')} km`}`,
    tipo,
    combustible,
    transmision,
    motorizacion,
    creado_en,
  };
  vehiculos.push(item);
  return item;
}

// Stock actual: los primeros de la lista son los ingresos más recientes
Object.keys(fichas).forEach((ficha, i) => {
  const monthsAgo = i < 3 ? 0 : 1 + (i % 5);
  const day = i < 3 ? 12 - i : 27 - i;
  vehiculo(`veh-${ficha}`, ficha, ficha === 'golf' ? 'Pausado' : 'Disponible', date(monthsAgo, day));
});

// Ventas de los últimos seis meses: [ficha, meses atrás, día, vendedor]
const ventas: [string, number, number, string][] = [
  ['hilux', 0, 2, 'emp-2'],
  ['raptor', 0, 5, 'emp-3'],
  ['corolla', 0, 9, 'emp-4'],
  ['m2', 0, 15, 'emp-2'],
  ['cross', 0, 19, 'emp-3'],
  ['taos', 1, 8, 'emp-4'],
  ['wrx', 1, 14, 'emp-2'],
  ['amarok', 1, 23, 'emp-3'],
  ['p208', 2, 6, 'emp-3'],
  ['mustang', 2, 18, 'emp-2'],
  ['sandero', 3, 11, 'emp-4'],
  ['tacoma', 3, 21, 'emp-2'],
  ['cronos', 4, 9, 'emp-3'],
  ['rs3used', 4, 20, 'emp-2'],
  ['kangoo', 5, 7, 'emp-4'],
  ['yaris', 5, 25, 'emp-3'],
];

ventas.forEach(([ficha, monthsAgo, day, empleadoId], i) => {
  const unidad = vehiculo(`veh-vendido-${i + 1}`, ficha, 'Vendido', date(monthsAgo + 1, 10 + (i % 15)));
  transacciones.push({
    id: `tx-${i + 1}`,
    tipo: 'Venta',
    vehiculo_id: unidad.id,
    empleado_id: empleadoId,
    monto: unidad.precio_venta,
    ganancia_neta: unidad.precio_venta - unidad.precio_compra,
    fecha: date(monthsAgo, day),
  });
});

// --- Caja ---

const categorias_caja = (
  [
    ['Adquisición de Inventario', 'EGRESO'],
    ['VENTAS', 'INGRESO'],
    ['SUELDOS_Y_COMISIONES', 'EGRESO'],
    ['Alquiler y Servicios', 'EGRESO'],
    ['Publicidad', 'EGRESO'],
    ['Gestoría y Transferencias', 'AMBOS'],
  ] as const
).map(([nombre, tipo_permitido], i) => ({ id: `cat-${i + 1}`, nombre, tipo_permitido, creado_en: date(36, 1) }));

const movimientos_caja: {
  id: string;
  tipo_movimiento: 'INGRESO' | 'EGRESO';
  monto: number;
  categoria_id: string;
  descripcion: string;
  fecha: string;
}[] = [];

function movimiento(categoria: number, tipo: 'INGRESO' | 'EGRESO', monto: number, fecha: string, descripcion: string) {
  movimientos_caja.push({
    id: `mov-${movimientos_caja.length + 1}`,
    tipo_movimiento: tipo,
    monto,
    categoria_id: `cat-${categoria}`,
    descripcion,
    fecha,
  });
}

// Mismos asientos automáticos que generan los triggers de la base real
vehiculos.forEach((v) =>
  movimiento(1, 'EGRESO', v.precio_compra, v.creado_en, `Egreso automático por adquisición de stock: ${v.marca} ${v.modelo} (Vehículo ID: ${v.id})`)
);
transacciones.forEach((tx) => {
  const v = vehiculos.find((item) => item.id === tx.vehiculo_id)!;
  movimiento(2, 'INGRESO', tx.monto, tx.fecha, `Ingreso por venta automática: ${v.marca} ${v.modelo} (Transacción ID: ${tx.id})`);
});

for (let monthsAgo = 5; monthsAgo >= 0; monthsAgo--) {
  movimiento(4, 'EGRESO', 2_850_000, date(monthsAgo, 3), 'Alquiler del salón y servicios del mes');
  movimiento(5, 'EGRESO', 900_000, date(monthsAgo, 7), 'Campaña de publicidad en redes');
  movimiento(6, 'INGRESO', 1_250_000, date(monthsAgo, 16), 'Honorarios de gestoría por transferencias');

  // El mes actual queda sin liquidar para que se vea el panel de pagos pendientes
  if (monthsAgo === 0) continue;
  const periodo = new Date(now.getFullYear(), now.getMonth() - monthsAgo, 1);
  const etiqueta = `${String(periodo.getMonth() + 1).padStart(2, '0')}/${periodo.getFullYear()}`;
  empleados
    .filter((e) => e.id !== 'emp-6' || monthsAgo >= 4)
    .forEach((e) => {
      const vendido = transacciones
        .filter((tx) => tx.empleado_id === e.id && new Date(tx.fecha).getMonth() === periodo.getMonth())
        .reduce((acc, tx) => acc + tx.monto, 0);
      const total = e.sueldo_fijo + (vendido * e.porcentaje_comision) / 100;
      if (total > 0) {
        movimiento(3, 'EGRESO', total, date(monthsAgo, 28), `Pago de sueldo - ${e.nombre} (ID: ${e.id}) - Período ${etiqueta}.`);
      }
    });
}

export const seed = {
  roles,
  empleados,
  vehiculos,
  transacciones,
  categorias_caja,
  movimientos_caja,
};

export type TableName = keyof typeof seed;

/**
 * Cliente de datos de la DEMO: imita el subconjunto de la API de Supabase que usa la app,
 * leyendo datos sembrados en memoria. Toda escritura devuelve un error de solo lectura.
 * La integración real con Supabase está en la rama `supabase`.
 */
/* eslint-disable @typescript-eslint/no-unused-vars -- las firmas imitan las de Supabase */
import { READ_ONLY_EVENT, READ_ONLY_MESSAGE, SESSION_COOKIE, DEMO_USERS, findUserByRole, type DemoUser } from '@/core/demo/config';
import { seed, type TableName } from '@/core/demo/seed';

// Las filas son heterogéneas, igual que en el cliente sin tipos generados de Supabase
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = any;

interface QueryResult<D = Row> {
  data: D | null;
  error: Error | null;
}

const FOREIGN_KEYS: Record<string, string> = {
  vehiculos: 'vehiculo_id',
  empleados: 'empleado_id',
  roles: 'rol_id',
  categorias_caja: 'categoria_id',
};

function rejectWrite(): QueryResult<never> {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(READ_ONLY_EVENT));
  }
  return { data: null, error: new Error(READ_ONLY_MESSAGE) };
}

function compare(a: unknown, b: unknown): number {
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b));
}

class Query<D = Row[]> implements PromiseLike<QueryResult<D>> {
  private filters: ((row: Row) => boolean)[] = [];
  private sort?: { column: string; ascending: boolean };
  private max?: number;
  private one = false;
  private write = false;
  private columns = '*';

  constructor(private readonly table: TableName) {}

  select(columns = '*') {
    this.columns = columns;
    return this;
  }
  eq(column: string, value: unknown) {
    this.filters.push((r) => r[column] === value);
    return this;
  }
  gte(column: string, value: string) {
    this.filters.push((r) => compare(r[column], value) >= 0);
    return this;
  }
  lt(column: string, value: string) {
    this.filters.push((r) => compare(r[column], value) < 0);
    return this;
  }
  lte(column: string, value: string) {
    this.filters.push((r) => compare(r[column], value) <= 0);
    return this;
  }
  like(column: string, pattern: string) {
    const text = pattern.replaceAll('%', '');
    this.filters.push((r) => String(r[column]).includes(text));
    return this;
  }
  order(column: string, { ascending = true }: { ascending?: boolean } = {}) {
    this.sort = { column, ascending };
    return this;
  }
  limit(count: number) {
    this.max = count;
    return this;
  }
  single() {
    this.one = true;
    return this as unknown as Query<Row>;
  }
  insert(_values: unknown) {
    this.write = true;
    return this;
  }
  update(_values: unknown) {
    this.write = true;
    return this;
  }
  delete() {
    this.write = true;
    return this;
  }

  // Resuelve relaciones del estilo `alias:tabla(columnas)`
  private withRelations(row: Row): Row {
    const result = { ...row };
    for (const [, alias, table] of this.columns.matchAll(/(?:(\w+):)?(\w+)\(/g)) {
      const related = seed[table as TableName] as Row[];
      const match = related.find((r) => r.id === row[FOREIGN_KEYS[table]]);
      result[alias ?? table] = match ? { ...match } : null;
    }
    return result;
  }

  private run(): QueryResult<D> {
    if (this.write) return rejectWrite();

    let rows = (seed[this.table] as Row[]).filter((r) => this.filters.every((f) => f(r)));
    if (this.sort) {
      const { column, ascending } = this.sort;
      rows = [...rows].sort((a, b) => compare(a[column], b[column]) * (ascending ? 1 : -1));
    }
    const data = rows.slice(0, this.max).map((r) => this.withRelations(r));

    if (!this.one) return { data: data as D, error: null };
    return data[0] ? { data: data[0], error: null } : { data: null, error: new Error('Registro no encontrado.') };
  }

  then<A = QueryResult<D>, B = never>(
    onFulfilled?: ((value: QueryResult<D>) => A | PromiseLike<A>) | null,
    onRejected?: ((reason: unknown) => B | PromiseLike<B>) | null
  ) {
    return Promise.resolve(this.run()).then(onFulfilled, onRejected);
  }
}

// --- Autenticación simulada: la sesión es una cookie con el rol elegido ---

interface Session {
  access_token: string;
  user: { email: string };
}

const listeners = new Set<(event: string, session: Session | null) => void>();

const toSession = (user: DemoUser): Session => ({ access_token: 'demo', user: { email: user.email } });

function readSession(): Session | null {
  if (typeof document === 'undefined') return null;
  const value = document.cookie.match(new RegExp(`(?:^|; )${SESSION_COOKIE}=([^;]*)`))?.[1];
  const user = findUserByRole(value);
  return user ? toSession(user) : null;
}

const auth = {
  async signInWithPassword({ email, password }: { email: string; password: string }) {
    const user = DEMO_USERS.find((u) => u.email === email.trim().toLowerCase() && u.password === password);
    if (!user) return { error: new Error('Usá una de las credenciales de demostración que ves en pantalla.') };
    document.cookie = `${SESSION_COOKIE}=${user.rol}; path=/; max-age=86400; SameSite=Lax`;
    listeners.forEach((l) => l('SIGNED_IN', toSession(user)));
    return { error: null };
  },
  async getSession() {
    return { data: { session: readSession() } };
  },
  onAuthStateChange(callback: (event: string, session: Session | null) => void) {
    listeners.add(callback);
    return { data: { subscription: { unsubscribe: () => void listeners.delete(callback) } } };
  },
  async signOut() {
    document.cookie = `${SESSION_COOKIE}=; path=/; max-age=0`;
    listeners.forEach((l) => l('SIGNED_OUT', null));
    return { error: null };
  },
};

const storage = {
  from(_bucket: string) {
    return {
      async upload(_path: string, _file: File) {
        return rejectWrite();
      },
      getPublicUrl(path: string) {
        return { data: { publicUrl: path } };
      },
    };
  },
};

export const supabase = {
  from: (table: TableName) => new Query(table),
  auth,
  storage,
};

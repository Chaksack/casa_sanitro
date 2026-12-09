import { e as badRequest, u as useDb, c as conflict } from '../nitro/nitro.mjs';
import { and, eq, ne } from 'drizzle-orm';
import { t as toHandle } from './catalog.mjs';

async function uniqueHandle(table, handle, title, excludeId) {
  const value = handle || toHandle(title);
  if (!value) throw badRequest("Could not derive a handle", [{ path: "handle", message: "Enter a handle" }]);
  const [taken] = await useDb().select({ id: table.id }).from(table).where(and(eq(table.handle, value), excludeId ? ne(table.id, excludeId) : void 0));
  if (taken) throw conflict(`The handle "${value}" is already in use`, [{ path: "handle", message: "Handle is taken" }]);
  return value;
}

export { uniqueHandle as u };
//# sourceMappingURL=handles.mjs.map

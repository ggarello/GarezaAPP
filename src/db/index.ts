import * as SQLite from "expo-sqlite";

let db: any = null;

// Abrir DB compatible (SDK nuevo y viejo)
async function getDb() {
  if (db) return db;

  // API nueva (Async)
  if (typeof (SQLite as any).openDatabaseAsync === "function") {
    db = await (SQLite as any).openDatabaseAsync("gareza.db");
    return db;
  }

  // API nueva (Sync)
  if (typeof (SQLite as any).openDatabaseSync === "function") {
    db = (SQLite as any).openDatabaseSync("gareza.db");
    return db;
  }

  // API clásica
  if (typeof (SQLite as any).openDatabase === "function") {
    db = (SQLite as any).openDatabase("gareza.db");
    return db;
  }

  throw new Error("expo-sqlite: no se pudo abrir la base de datos");
}

// Ejecutar SQL compatible
async function exec(sql: string, params: any[] = []) {
  const database = await getDb();

  // API moderna (async)
  if (typeof database.runAsync === "function") {
    // runAsync sirve para INSERT/UPDATE/DELETE con params
    return database.runAsync(sql, params);
  }

  // API moderna (sync)
  if (typeof database.runSync === "function") {
    return database.runSync(sql, params);
  }

  // API clásica (transaction/executeSql)
  if (typeof database.transaction === "function") {
    return new Promise((resolve, reject) => {
      database.transaction((tx: any) => {
        tx.executeSql(
          sql,
          params,
          (_: any, result: any) => resolve(result),
          (_: any, error: any) => {
            reject(error);
            return true;
          }
        );
      });
    });
  }

  throw new Error("expo-sqlite: no hay API de ejecución disponible");
}

async function getFirst(sql: string, params: any[] = []) {
  const database = await getDb();

  // API moderna (async)
  if (typeof database.getFirstAsync === "function") {
    return database.getFirstAsync(sql, params);
  }

  // API moderna (sync)
  if (typeof database.getFirstSync === "function") {
    return database.getFirstSync(sql, params);
  }

  // API clásica
  if (typeof database.transaction === "function") {
    const res: any = await exec(sql, params);
    if (!res?.rows || res.rows.length === 0) return null;
    return res.rows.item(0);
  }

  throw new Error("expo-sqlite: no hay API de lectura disponible");
}

// 1) Crear tabla
export async function initDb() {
  await exec(`
    CREATE TABLE IF NOT EXISTS sessions (
      localId TEXT PRIMARY KEY NOT NULL,
      email TEXT NOT NULL,
      token TEXT NOT NULL
    );
  `);
}

// 2) Guardar sesión
export async function insertSession(session: { localId: string; email: string; token: string }) {
  await exec(`DELETE FROM sessions;`);
  await exec(
    `INSERT INTO sessions (localId, email, token) VALUES (?, ?, ?);`,
    [session.localId, session.email, session.token]
  );
}

// 3) Obtener sesión
export async function fetchSession() {
  const row = await getFirst(`SELECT localId, email, token FROM sessions LIMIT 1;`);
  return row ?? null;
}

// 4) Borrar sesión
export async function deleteSession() {
  await exec(`DELETE FROM sessions;`);
}

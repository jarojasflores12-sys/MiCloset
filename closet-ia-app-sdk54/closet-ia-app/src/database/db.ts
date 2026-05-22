import * as SQLite from 'expo-sqlite';

export const db = SQLite.openDatabaseSync('closet_ia.db');

export async function initDatabase(): Promise<void> {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS prendas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      tipo TEXT NOT NULL,
      color TEXT DEFAULT '',
      temporada TEXT DEFAULT '',
      ocasion TEXT DEFAULT '',
      nivel_abrigo TEXT DEFAULT '',
      imagen_uri TEXT NOT NULL,
      notas TEXT DEFAULT '',
      fecha_creacion TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS outfits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      ocasion TEXT DEFAULT '',
      descripcion TEXT DEFAULT '',
      fecha_creacion TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS outfit_prendas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      outfit_id INTEGER NOT NULL,
      prenda_id INTEGER NOT NULL,
      FOREIGN KEY (outfit_id) REFERENCES outfits(id) ON DELETE CASCADE,
      FOREIGN KEY (prenda_id) REFERENCES prendas(id) ON DELETE CASCADE
    );
  `);
}

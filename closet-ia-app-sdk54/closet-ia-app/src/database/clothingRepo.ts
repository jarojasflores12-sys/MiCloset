import { db } from './db';
import type { ClothingItem, NewClothingItem } from '@/types/clothing';

type ClothingRow = {
  id: number;
  nombre: string;
  tipo: string;
  color: string;
  temporada: string;
  ocasion: string;
  nivel_abrigo: string;
  imagen_uri: string;
  notas: string;
  fecha_creacion: string;
};

function mapRow(row: ClothingRow): ClothingItem {
  return {
    id: row.id,
    nombre: row.nombre,
    tipo: row.tipo,
    color: row.color,
    temporada: row.temporada,
    ocasion: row.ocasion,
    nivelAbrigo: row.nivel_abrigo,
    imagenUri: row.imagen_uri,
    notas: row.notas,
    fechaCreacion: row.fecha_creacion
  };
}

export async function createClothingItem(item: NewClothingItem): Promise<number> {
  const result = await db.runAsync(
    `INSERT INTO prendas (nombre, tipo, color, temporada, ocasion, nivel_abrigo, imagen_uri, notas)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    item.nombre.trim(),
    item.tipo.trim(),
    item.color.trim(),
    item.temporada.trim(),
    item.ocasion.trim(),
    item.nivelAbrigo.trim(),
    item.imagenUri,
    item.notas.trim()
  );

  return Number(result.lastInsertRowId);
}

export async function getClothingItems(): Promise<ClothingItem[]> {
  const rows = await db.getAllAsync<ClothingRow>(
    'SELECT * FROM prendas ORDER BY fecha_creacion DESC, id DESC'
  );
  return rows.map(mapRow);
}

export async function getClothingItemById(id: number): Promise<ClothingItem | null> {
  const row = await db.getFirstAsync<ClothingRow>('SELECT * FROM prendas WHERE id = ?', id);
  return row ? mapRow(row) : null;
}

export async function deleteClothingItem(id: number): Promise<void> {
  await db.runAsync('DELETE FROM prendas WHERE id = ?', id);
}

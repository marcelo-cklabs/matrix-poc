import Database from 'better-sqlite3';
import { join } from 'path';

// Conexão simples e direta com SQLite
export function getDatabase() {
  const dbPath = join(process.cwd(), 'public', 'matrix.db');
  return new Database(dbPath);
}

// Query helper para facilitar o uso
export function query<T = any>(sql: string, params: any[] = []): T[] {
  const db = getDatabase();
  try {
    const stmt = db.prepare(sql);
    const result = stmt.all(params) as T[];
    return result;
  } finally {
    db.close();
  }
}

// Query para um único resultado
export function queryOne<T = any>(sql: string, params: any[] = []): T | null {
  const db = getDatabase();
  try {
    const stmt = db.prepare(sql);
    const result = stmt.get(params) as T | undefined;
    return result || null;
  } finally {
    db.close();
  }
}

// Execute para comandos que não retornam dados
export function execute(sql: string, params: any[] = []): { changes: number; lastInsertRowid: number | bigint } {
  const db = getDatabase();
  try {
    const stmt = db.prepare(sql);
    return stmt.run(params);
  } finally {
    db.close();
  }
}

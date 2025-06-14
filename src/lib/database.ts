import initSqlJs from 'sql.js';
import { join } from 'path';
import { readFileSync, existsSync } from 'fs';

let SQL: any = null;
let db: any = null;

// Inicializar SQL.js
async function initializeDatabase() {
  if (SQL && db) {
    return db;
  }

  try {
    // Inicializar SQL.js
    SQL = await initSqlJs({
      // Para Next.js, o wasm precisa estar em public/
      locateFile: (file: string) => {
        if (process.env.NODE_ENV === 'production') {
          return `https://sql.js.org/dist/${file}`;
        }
        return `/sql-wasm.wasm`; // Local development
      }
    });

    // Encontrar o caminho do banco
    const possiblePaths = [
      join(process.cwd(), 'public', 'matrix.db'),
      join('/home/site/wwwroot', 'public', 'matrix.db'),
      join('/home/site/wwwroot', 'matrix.db'),
    ];

    let dbPath = possiblePaths[0];
    for (const path of possiblePaths) {
      if (existsSync(path)) {
        dbPath = path;
        console.log(`✅ Database encontrado em: ${dbPath}`);
        break;
      }
    }

    if (!existsSync(dbPath)) {
      throw new Error(`Database file not found. Tried paths: ${possiblePaths.join(', ')}`);
    }

    // Ler o arquivo do banco
    const filebuffer = readFileSync(dbPath);
    
    // Criar a instância do banco
    db = new SQL.Database(filebuffer);
    
    console.log('✅ Database conectado com sucesso usando sql.js!');
    return db;
  } catch (error) {
    console.error('❌ Erro ao conectar no database:', error);
    throw new Error(`Failed to connect to database: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Conexão com SQLite usando sql.js
export async function getDatabase() {
  return await initializeDatabase();
}

// Query helper para facilitar o uso
export async function query<T = any>(sql: string, params: any[] = []): Promise<T[]> {
  const db = await getDatabase();
  try {
    const stmt = db.prepare(sql);
    const result = stmt.all(params);
    return result as T[];
  } catch (error) {
    console.error('Erro na query:', error);
    throw error;
  }
}

// Query para um único resultado
export async function queryOne<T = any>(sql: string, params: any[] = []): Promise<T | null> {
  const db = await getDatabase();
  try {
    const stmt = db.prepare(sql);
    const result = stmt.get(params);
    return result as T || null;
  } catch (error) {
    console.error('Erro na query:', error);
    throw error;
  }
}

// Execute para comandos que não retornam dados
export async function execute(sql: string, params: any[] = []): Promise<{ changes: number; lastInsertRowid: number | bigint }> {
  const db = await getDatabase();
  try {
    const stmt = db.prepare(sql);
    const result = stmt.run(params);
    return {
      changes: result.changes || 0,
      lastInsertRowid: result.lastInsertRowid || 0
    };
  } catch (error) {
    console.error('Erro na execução:', error);
    throw error;
  }
}

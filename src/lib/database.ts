import Database from 'better-sqlite3';
import { join } from 'path';
import { existsSync } from 'fs';

// Conexão simples e direta com SQLite
export function getDatabase() {
  // Em produção no Azure, os arquivos ficam em locais diferentes
  const possiblePaths = [
    join(process.cwd(), 'public', 'matrix.db'),           // Local development
    join(process.cwd(), '.next', 'static', 'chunks', 'pages', 'public', 'matrix.db'), // Next.js build
    join(process.cwd(), 'matrix.db'),                     // Root directory
    join('/home/site/wwwroot', 'public', 'matrix.db'),    // Azure specific path
    join('/home/site/wwwroot', 'matrix.db'),              // Azure root
  ];

  let dbPath = possiblePaths[0]; // Default
  
  // Encontrar o caminho que existe
  for (const path of possiblePaths) {
    if (existsSync(path)) {
      dbPath = path;
      console.log(`Database encontrado em: ${dbPath}`);
      break;
    }
  }
  
  // Se não encontrou em nenhum lugar, mostrar erro detalhado
  if (!existsSync(dbPath)) {
    console.error('Database não encontrado em nenhum dos caminhos:');
    possiblePaths.forEach(path => console.error(`  - ${path}`));
    console.error(`Current working directory: ${process.cwd()}`);
    console.error(`Environment: ${process.env.NODE_ENV}`);
    
    throw new Error(`Database file not found. Tried paths: ${possiblePaths.join(', ')}`);
  }

  try {
    const db = new Database(dbPath);
    console.log('✅ Database conectado com sucesso!');
    return db;
  } catch (error) {
    console.error('❌ Erro ao conectar no database:', error);
    throw new Error(`Failed to connect to database: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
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

import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

let dbInstance: any = null;
let dbType: 'better-sqlite3' | 'sql.js' | null = null;

// Verificar qual tipo de banco usar
function getDatabaseType(): 'better-sqlite3' | 'sql.js' {
  // SEMPRE tentar better-sqlite3 primeiro, especialmente no Docker
  // sql.js só como último recurso
  return 'better-sqlite3';
}

// Função para carregar better-sqlite3
async function loadBetterSqlite3() {
  try {
    console.log('📚 Carregando better-sqlite3...');
    const Database = require('better-sqlite3');
    console.log('✅ better-sqlite3 carregado com sucesso');
    return Database;
  } catch (error) {
    console.error('❌ Erro ao carregar better-sqlite3:', error);
    console.log('💡 Fallback para sql.js...');
    return null;
  }
}

// Função para carregar sql.js (apenas fallback)
async function loadSqlJs() {
  try {
    console.log('📚 Carregando sql.js como fallback...');
    
    // Tentar via CDN primeiro (mais confiável no Docker)
    const initSqlJs = require('sql.js');
    
    if (typeof initSqlJs !== 'function') {
      throw new Error('sql.js module is not a function');
    }

    console.log('🌐 Usando WASM do CDN (mais confiável)');
    const SQLModule = await initSqlJs({
      locateFile: (file: string) => `https://sql.js.org/dist/${file}`
    });

    console.log('✅ sql.js inicializado com sucesso');
    return SQLModule;
    
  } catch (error) {
    console.error('❌ Erro ao carregar sql.js:', error);
    throw error;
  }
}

// Função para inicializar o database
async function initializeDatabase() {
  if (dbInstance) {
    console.log('♻️ Reutilizando conexão existente');
    return { db: dbInstance, type: dbType };
  }

  try {
    console.log('🔄 Iniciando inicialização do banco de dados...');
    
    // Encontrar arquivo do banco
    const possiblePaths = [
      join(process.cwd(), 'public', 'matrix.db'),
      join('/app/public', 'matrix.db'), // Docker path específico
      join('/home/site/wwwroot', 'public', 'matrix.db'),
      join('/home/site/wwwroot', 'matrix.db'),
      join(process.cwd(), 'matrix.db'),
    ];

    let dbPath = '';
    for (const path of possiblePaths) {
      if (existsSync(path)) {
        dbPath = path;
        console.log(`✅ Database encontrado: ${dbPath}`);
        break;
      }
    }

    if (!dbPath) {
      throw new Error(`Database não encontrado nos caminhos: ${possiblePaths.join(', ')}`);
    }

    // SEMPRE tentar better-sqlite3 primeiro
    console.log('🎯 Tentando better-sqlite3 (método preferido)...');
    try {
      const Database = await loadBetterSqlite3();
      if (Database) {
        console.log('🗄️ Inicializando better-sqlite3...');
        dbInstance = new Database(dbPath, { readonly: true });
        dbType = 'better-sqlite3';
        
        // Teste de conectividade
        const test = dbInstance.prepare('SELECT 1 as test').get();
        console.log('✅ better-sqlite3 conectado:', test);
        
        return { db: dbInstance, type: dbType };
      }
    } catch (error) {
      console.error('⚠️ better-sqlite3 falhou:', error);
    }

    // Fallback para sql.js apenas se better-sqlite3 falhar
    console.log('🔄 Tentando sql.js como fallback...');
    const SQL = await loadSqlJs();
    const filebuffer = readFileSync(dbPath);
    
    dbInstance = new SQL.Database(filebuffer);
    dbType = 'sql.js';
    
    // Teste de conectividade
    const testResult = dbInstance.exec('SELECT 1 as test');
    console.log('✅ sql.js conectado:', testResult);
    
    return { db: dbInstance, type: dbType };
    
  } catch (error) {
    console.error('❌ Erro ao inicializar database:', error);
    dbInstance = null;
    dbType = null;
    throw new Error(`Failed to connect to database: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Conexão com SQLite
export async function getDatabase() {
  const result = await initializeDatabase();
  return result.db;
}

// Query helper que funciona com ambos os tipos
export async function query<T = any>(sql: string, params: any[] = []): Promise<T[]> {
  const { db, type } = await initializeDatabase();
  
  try {
    console.log(`🔍 Executando query (${type}): ${sql.substring(0, 100)}${sql.length > 100 ? '...' : ''}`);
    
    if (type === 'better-sqlite3') {
      // better-sqlite3 implementation
      try {
        let stmt;
        if (params.length > 0) {
          stmt = db.prepare(sql);
          const results = stmt.all(params);
          return results as T[];
        } else {
          stmt = db.prepare(sql);
          const results = stmt.all();
          return results as T[];
        }
      } catch (error) {
        console.error('❌ Erro na query better-sqlite3:', error);
        throw error;
      }
    } else {
      // sql.js implementation
      let stmt;
      try {
        stmt = db.prepare(sql);
        const result: T[] = [];
        
        if (params.length > 0) {
          stmt.bind(params);
        }
        
        while (stmt.step()) {
          result.push(stmt.getAsObject() as T);
        }
        
        return result;
      } finally {
        if (stmt) {
          stmt.free();
        }
      }
    }
  } catch (error) {
    console.error('❌ Erro na execução da query:', error);
    throw error;
  }
}

// Query para um único resultado
export async function queryOne<T = any>(sql: string, params: any[] = []): Promise<T | null> {
  const results = await query<T>(sql, params);
  return results.length > 0 ? results[0] : null;
}

// Execute para comandos que não retornam dados
export async function execute(sql: string, params: any[] = []): Promise<{ changes: number; lastInsertRowid: number | bigint }> {
  const { db, type } = await initializeDatabase();
  
  try {
    console.log(`🔧 Executando comando (${type}): ${sql.substring(0, 100)}${sql.length > 100 ? '...' : ''}`);
    
    if (type === 'better-sqlite3') {
      // better-sqlite3 implementation
      let stmt;
      if (params.length > 0) {
        stmt = db.prepare(sql);
        const info = stmt.run(params);
        return {
          changes: info.changes,
          lastInsertRowid: info.lastInsertRowid
        };
      } else {
        stmt = db.prepare(sql);
        const info = stmt.run();
        return {
          changes: info.changes,
          lastInsertRowid: info.lastInsertRowid
        };
      }
    } else {
      // sql.js implementation
      let stmt;
      try {
        stmt = db.prepare(sql);
        
        if (params.length > 0) {
          stmt.bind(params);
        }
        
        stmt.step();
        
        return {
          changes: 1, // sql.js doesn't provide this info easily
          lastInsertRowid: 0
        };
      } finally {
        if (stmt) {
          stmt.free();
        }
      }
    }
  } catch (error) {
    console.error('❌ Erro na execução do comando:', error);
    throw error;
  }
}

// Função para fechar a conexão
export async function closeDatabase() {
  if (dbInstance) {
    try {
      if (dbType === 'better-sqlite3') {
        dbInstance.close();
      } else {
        dbInstance.close();
      }
      console.log('✅ Database fechado com sucesso');
    } catch (error) {
      console.error('❌ Erro ao fechar database:', error);
    } finally {
      dbInstance = null;
      dbType = null;
    }
  }
}

// Função de diagnóstico
export async function diagnosticDatabase() {
  try {
    console.log('🔍 Iniciando diagnóstico do banco de dados...');
    
    const { db, type } = await initializeDatabase();
    console.log(`🎯 Usando: ${type}`);
    
    // Teste básico
    const testQuery = await query('SELECT 1 as test');
    console.log('✅ Teste básico:', testQuery);
    
    // Listar tabelas
    const tables = await query(`
      SELECT name FROM sqlite_master 
      WHERE type='table' 
      ORDER BY name
    `);
    console.log('📋 Tabelas encontradas:', tables.map(t => (t as any).name));
    
    // Verificar tabelas importantes
    const importantTables = ['clientes', 'estabelecimentos', 'equipamentos', 'chamados'];
    
    for (const tableName of importantTables) {
      try {
        const count = await queryOne(`SELECT COUNT(*) as count FROM ${tableName}`);
        console.log(`📊 ${tableName}: ${(count as any)?.count || 0} registros`);
      } catch (error) {
        console.log(`❌ Tabela ${tableName} não encontrada:`, error);
      }
    }
    
    console.log('✅ Diagnóstico concluído');
    return true;
    
  } catch (error) {
    console.error('❌ Erro no diagnóstico:', error);
    return false;
  }
}

// Função para obter informações do sistema
export async function getDatabaseInfo() {
  try {
    const { type } = await initializeDatabase();
    return {
      type,
      platform: process.platform,
      nodeEnv: process.env.NODE_ENV,
      nodeVersion: process.version
    };
  } catch (error) {
    return {
      type: 'error',
      platform: process.platform,
      nodeEnv: process.env.NODE_ENV,
      nodeVersion: process.version,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}
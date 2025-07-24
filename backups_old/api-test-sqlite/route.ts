import { NextResponse } from 'next/server';
import { join } from 'path';
import { existsSync } from 'fs';
import type { SqlJsStatic } from 'sql.js';

export async function GET() {
  try {
    // Primeiro, verificar se conseguimos importar o sql.js
    let sqliteImportError: string | null = null;
    let SQL: SqlJsStatic | null = null;
    
    try {
      const initSqlJs = await import('sql.js');
      // Inicializar o SQL.js
      SQL = await initSqlJs.default({
        locateFile: (file: string) => {
          if (process.env.NODE_ENV === 'production') {
            return `https://sql.js.org/dist/${file}`;
          }
          return `/sql-wasm.wasm`;
        }
      });
    } catch (error) {
      sqliteImportError = error instanceof Error ? error.message : 'Unknown import error';
    }

    // Verificar o caminho do banco
    const dbPath = join(process.cwd(), 'public', 'matrix.db');
    const dbExists = existsSync(dbPath);

    // Tentar conectar no banco
    let connectionError: string | null = null;
    let connectionSuccess = false;
    let queryResult: any = null;

    if (SQL && dbExists) {
      try {
        // Ler o arquivo do banco
        const fs = await import('fs');
        const filebuffer = fs.readFileSync(dbPath);
        
        // Criar a instância do banco
        const database = new SQL.Database(filebuffer);
        connectionSuccess = true;
        
        // Tentar fazer uma query simples
        try {
          const stmt = database.prepare('SELECT COUNT(*) as count FROM sqlite_master WHERE type="table"');
          stmt.step();
          const result = stmt.getAsObject();
          stmt.free();
          queryResult = result;
        } catch (queryError) {
          queryResult = { error: queryError instanceof Error ? queryError.message : 'Query error' };
        }
      } catch (error) {
        connectionError = error instanceof Error ? error.message : 'Connection error';
      }
    }

    return NextResponse.json({
      sqlite: {
        importError: sqliteImportError,
        importSuccess: SQL !== null
      },
      database: {
        path: dbPath,
        exists: dbExists,
        connectionError,
        connectionSuccess,
        queryResult
      },
      environment: {
        nodeVersion: process.version,
        platform: process.platform,
        arch: process.arch,
        azureEnv: {
          website_node_default_version: process.env.WEBSITE_NODE_DEFAULT_VERSION,
          website_platform_arch: process.env.WEBSITE_PLATFORM_ARCH
        }
      }
    });
  } catch (error) {
    return NextResponse.json({
      error: 'Failed to test SQLite connection',
      details: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    }, { status: 500 });
  }
}

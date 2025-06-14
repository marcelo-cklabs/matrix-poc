import { NextResponse } from 'next/server';
import { join } from 'path';
import { existsSync } from 'fs';

export async function GET() {
  try {
    // Primeiro, verificar se conseguimos importar o sql.js
    let sqliteImportError = null;
    let SQL = null;
    
    try {
      const sqljs = await import('sql.js');
      SQL = sqljs.default;
    } catch (error) {
      sqliteImportError = error instanceof Error ? error.message : 'Unknown import error';
    }

    // Verificar o caminho do banco
    const dbPath = join(process.cwd(), 'public', 'matrix.db');
    const dbExists = existsSync(dbPath);

    // Tentar conectar no banco
    let connectionError = null;
    let connectionSuccess = false;
    let queryResult = null;

    if (SQL && dbExists) {
      try {
        // Usar sql.js
        const { getDatabase } = await import('@/lib/database');
        const db = await getDatabase();
        connectionSuccess = true;
        
        // Tentar fazer uma query simples
        try {
          const stmt = db.prepare('SELECT COUNT(*) as count FROM sqlite_master WHERE type="table"');
          const result = stmt.get([]);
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

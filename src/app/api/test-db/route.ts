import { NextResponse } from 'next/server';
import { diagnosticDatabase, query, queryOne } from '@/lib/database';

export async function GET() {
  try {
    console.log('🧪 Iniciando teste completo do banco de dados...');
    
    // Executar diagnóstico completo
    const diagnosticResult = await diagnosticDatabase();
    
    if (!diagnosticResult) {
      throw new Error('Diagnóstico do banco de dados falhou');
    }
    
    // Teste de queries básicas
    console.log('🔍 Testando queries básicas...');
    
    const tests = [];
    
    // Teste 1: Query simples
    try {
      const simpleTest = await query('SELECT 1 as numero, "Hello World" as texto');
      tests.push({
        name: 'Query Simples',
        status: 'success',
        result: simpleTest,
        message: 'Query básica funcionou'
      });
    } catch (error) {
      tests.push({
        name: 'Query Simples',
        status: 'error',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
    
    // Teste 2: Contagem de clientes
    try {
      const clientesCount = await queryOne('SELECT COUNT(*) as total FROM clientes');
      tests.push({
        name: 'Contagem de Clientes',
        status: 'success',
        result: clientesCount,
        message: `Encontrados ${(clientesCount as any)?.total || 0} clientes`
      });
    } catch (error) {
      tests.push({
        name: 'Contagem de Clientes',
        status: 'error',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
    
    // Teste 3: Contagem de equipamentos
    try {
      const equipamentosCount = await queryOne('SELECT COUNT(*) as total FROM equipamentos');
      tests.push({
        name: 'Contagem de Equipamentos',
        status: 'success',
        result: equipamentosCount,
        message: `Encontrados ${(equipamentosCount as any)?.total || 0} equipamentos`
      });
    } catch (error) {
      tests.push({
        name: 'Contagem de Equipamentos',
        status: 'error',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
    
    // Teste 4: Query com JOIN
    try {
      const joinTest = await query(`
        SELECT 
          c.nome as cliente,
          COUNT(e.id) as equipamentos
        FROM clientes c
        LEFT JOIN estabelecimentos est ON c.id = est.cliente_id
        LEFT JOIN equipamentos e ON est.id = e.estabelecimento_id
        GROUP BY c.id, c.nome
        LIMIT 5
      `);
      tests.push({
        name: 'Query com JOIN',
        status: 'success',
        result: joinTest,
        message: `Query complexa retornou ${joinTest.length} resultados`
      });
    } catch (error) {
      tests.push({
        name: 'Query com JOIN',
        status: 'error',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
    
    // Teste 5: Lista de tabelas
    try {
      const tables = await query(`
        SELECT name, type 
        FROM sqlite_master 
        WHERE type IN ('table', 'view')
        ORDER BY name
      `);
      tests.push({
        name: 'Lista de Tabelas',
        status: 'success',
        result: tables,
        message: `Encontradas ${tables.length} tabelas/views`
      });
    } catch (error) {
      tests.push({
        name: 'Lista de Tabelas',
        status: 'error',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
    
    // Estatísticas finais
    const successCount = tests.filter(t => t.status === 'success').length;
    const errorCount = tests.filter(t => t.status === 'error').length;
    
    const response = {
      timestamp: new Date().toISOString(),
      platform: process.platform,
      nodeVersion: process.version,
      environment: process.env.NODE_ENV || 'development',
      summary: {
        total: tests.length,
        success: successCount,
        errors: errorCount,
        successRate: Math.round((successCount / tests.length) * 100)
      },
      tests,
      message: successCount === tests.length 
        ? '✅ Todos os testes passaram! Banco de dados funcionando perfeitamente.'
        : `⚠️ ${errorCount} teste(s) falharam de ${tests.length} executados.`
    };
    
    console.log('🎉 Teste completo finalizado:', response.summary);
    
    return NextResponse.json(response);
    
  } catch (error) {
    console.error('❌ Erro no teste do banco de dados:', error);
    
    return NextResponse.json({
      timestamp: new Date().toISOString(),
      platform: process.platform,
      nodeVersion: process.version,
      environment: process.env.NODE_ENV || 'development',
      error: true,
      message: 'Falha crítica no teste do banco de dados',
      details: error instanceof Error ? error.message : 'Erro desconhecido',
      stack: error instanceof Error ? error.stack : undefined
    }, { status: 500 });
  }
}

// Rota POST para testes específicos
export async function POST(request: Request) {
  try {
    const { sql, params = [] } = await request.json();
    
    if (!sql) {
      return NextResponse.json({
        error: 'SQL query is required'
      }, { status: 400 });
    }
    
    console.log('🧪 Executando teste personalizado:', sql);
    
    const result = await query(sql, params);
    
    return NextResponse.json({
      timestamp: new Date().toISOString(),
      sql,
      params,
      result,
      count: result.length,
      message: 'Query executada com sucesso'
    });
    
  } catch (error) {
    console.error('❌ Erro no teste personalizado:', error);
    
    return NextResponse.json({
      timestamp: new Date().toISOString(),
      error: true,
      message: 'Erro ao executar query personalizada',
      details: error instanceof Error ? error.message : 'Erro desconhecido'
    }, { status: 500 });
  }
}

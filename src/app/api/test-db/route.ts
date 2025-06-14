import { NextResponse } from 'next/server';
import { query } from '@/lib/database';

export async function GET() {
  try {
    // Teste simples de conexão
    const result = await query('SELECT COUNT(*) as total FROM clientes');
    
    return NextResponse.json({
      status: 'success',
      message: 'Conexão SQLite funcionando',
      totalClientes: result[0]?.total || 0
    });
  } catch (error) {
    console.error('Erro ao testar conexão SQLite:', error);
    return NextResponse.json(
      { 
        status: 'error',
        error: 'Erro na conexão SQLite',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

import { NextResponse } from 'next/server';
import { query } from '@/lib/database';

export async function GET() {
  try {
    // Query direta para buscar clientes com seus estabelecimentos
    const clientes = await query(`
      SELECT 
        c.id,
        c.nome,
        c.identificacao,
        c.telefone,
        c.endereco,
        c.descricao
      FROM clientes c
      ORDER BY c.nome
    `);

    console.log('Clientes carregados do SQLite:', clientes.length);
    return NextResponse.json(clientes);
  } catch (error) {
    console.error('Erro ao carregar clientes do SQLite:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao carregar dados de clientes',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

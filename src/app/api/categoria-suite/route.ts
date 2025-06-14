import { NextResponse } from 'next/server';
import { query } from '@/lib/database';

export async function GET() {
  try {
    // Query para buscar categorias de suíte
    const categorias = await query(`
      SELECT 
        cs.id,
        cs.cadastro_padrao as cadastroPadrao,
        cs.descricao,
        cs.estabelecimento_id as estabelecimentoId,
        cs.data_criacao as dataCriacao,
        cs.ultima_alteracao as ultimaAlteracao,
        cs.criado_por as criadoPor,
        cs.alterado_por as alteradoPor,
        est.nome as estabelecimentoNome,
        c.nome as clienteNome
      FROM categoria_suite cs
      LEFT JOIN estabelecimentos est ON cs.estabelecimento_id = est.id
      LEFT JOIN clientes c ON est.cliente_id = c.id
      ORDER BY cs.descricao
    `);

    console.log('Categorias de suíte carregadas do SQLite:', categorias.length);
    return NextResponse.json(categorias);
  } catch (error) {
    console.error('Erro ao carregar categorias de suíte do SQLite:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao carregar dados de categorias de suíte',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

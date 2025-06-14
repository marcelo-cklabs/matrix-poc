import { NextResponse } from 'next/server';
import { query } from '@/lib/database';

export async function GET() {
  try {
    // Query para buscar suítes com categorias (corrigido)
    const suites = await query(`
      SELECT 
        s.id,
        s.estabelecimento_id as estabelecimentoId,
        s.descricao,
        s.categoria_id as categoriaId,
        s.ativo,
        cs.descricao as categoriaNome,
        cs.cadastro_padrao as categoriaPadrao
      FROM suites s
      LEFT JOIN categoria_suite cs ON s.categoria_id = cs.id
      WHERE s.ativo = 1
      ORDER BY s.estabelecimento_id, s.id
    `);

    // Formatar para compatibilidade com a estrutura anterior
    const suitesFormatadas = suites.map((s: any) => ({
      id: s.id,
      estabelecimentoId: s.estabelecimentoId,
      numero: s.descricao || `Suite ${s.id}`, // Mapeamento temporário
      ativo: s.ativo === 1,
      categoriaId: s.categoriaId,
      categoria: s.categoriaId ? {
        id: s.categoriaId,
        nome: s.categoriaNome || 'Sem categoria',
        descricao: s.categoriaNome || 'Sem categoria',
        cadastroPadrao: s.categoriaPadrao === 1
      } : null
    }));

    console.log('Suítes carregadas do SQLite:', suitesFormatadas.length);
    return NextResponse.json(suitesFormatadas);
  } catch (error) {
    console.error('Erro ao carregar suítes do SQLite:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao carregar dados de suítes',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

import { NextResponse } from 'next/server';
import { query } from '@/lib/database';

export async function GET() {
  try {
    // Query para buscar chamados
    const chamados = await query(`
      SELECT 
        ch.id,
        ch.cliente_id as clienteId,
        ch.estabelecimento_id as estabelecimentoId,
        ch.suite_id as suiteId,
        ch.titulo,
        ch.descricao,
        ch.status,
        ch.prioridade,
        ch.data_abertura as dataAbertura,
        ch.data_fechamento as dataFechamento,
        c.nome as clienteNome,
        e.nome as estabelecimentoNome
      FROM chamados ch
      JOIN clientes c ON ch.cliente_id = c.id
      JOIN estabelecimentos e ON ch.estabelecimento_id = e.id
      ORDER BY ch.data_abertura DESC
    `);

    // Formatar chamados
    const chamadosFormatados = chamados.map((ch: any) => ({
      id: ch.id.toString(),
      clienteId: ch.clienteId.toString(),
      unidadeId: ch.estabelecimentoId.toString(),
      suiteId: ch.suiteId ? ch.suiteId.toString() : undefined,
      titulo: ch.titulo,
      descricao: ch.descricao,
      status: ch.status,
      prioridade: ch.prioridade,
      dataAbertura: ch.dataAbertura,
      dataFechamento: ch.dataFechamento
    }));

    console.log('Chamados carregados do SQLite:', chamadosFormatados.length);
    return NextResponse.json(chamadosFormatados);
  } catch (error) {
    console.error('Erro ao carregar chamados do SQLite:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao carregar dados de chamados',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

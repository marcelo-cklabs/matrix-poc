import { NextResponse } from 'next/server';
import { query } from '@/lib/database';

export async function GET() {
  try {
    // Query para chamados abertos
    const chamadosAbertos = query(`
      SELECT COUNT(*) as total
      FROM chamados 
      WHERE status = 'aberto'
    `)[0]?.total || 0;

    // Query para equipamentos não associados (órfãos)
    const equipamentosOrfaos = query(`
      SELECT COUNT(*) as total
      FROM equipamentos e
      LEFT JOIN equipamento_suite es ON e.id = es.equipamento_id
      WHERE es.equipamento_id IS NULL
    `)[0]?.total || 0;

    // Query para clientes com mais chamados abertos
    const clientesComChamados = query(`
      SELECT 
        c.nome as cliente,
        COUNT(ch.id) as quantidade
      FROM chamados ch
      JOIN clientes c ON ch.cliente_id = c.id
      WHERE ch.status = 'aberto'
      GROUP BY c.id, c.nome
      ORDER BY quantidade DESC
      LIMIT 10
    `);

    // Query para clientes com mais equipamentos não associados
    const clientesComEquipamentosOrfaos = query(`
      SELECT 
        c.nome as cliente,
        COUNT(e.id) as quantidade
      FROM equipamentos e
      JOIN estabelecimentos est ON e.estabelecimento_id = est.id
      JOIN clientes c ON est.cliente_id = c.id
      LEFT JOIN equipamento_suite es ON e.id = es.equipamento_id
      WHERE es.equipamento_id IS NULL
      GROUP BY c.id, c.nome
      HAVING quantidade > 0
      ORDER BY quantidade DESC
      LIMIT 10
    `);

    // Montar resposta no formato esperado pelo dashboard
    const dashboardData = {
      metricas: {
        chamadosAbertos: chamadosAbertos,
        painelNaoAssociados: equipamentosOrfaos
      },
      chamadosPorCliente: clientesComChamados,
      painelPorCliente: clientesComEquipamentosOrfaos
    };

    console.log('Dashboard data carregado do SQLite:', {
      chamadosAbertos,
      equipamentosOrfaos,
      clientesComChamados: clientesComChamados.length,
      clientesComEquipamentosOrfaos: clientesComEquipamentosOrfaos.length
    });

    return NextResponse.json(dashboardData);
  } catch (error) {
    console.error('Erro ao carregar dados do dashboard do SQLite:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao carregar dados do dashboard',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

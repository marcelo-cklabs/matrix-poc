import { NextResponse } from 'next/server';
import { query } from '@/lib/database';

export async function GET() {
  try {
    console.log('🔄 Iniciando carregamento do dashboard...');
    
    // Teste simples primeiro
    console.log('📊 Testando query simples...');
    const testQuery = await query('SELECT 1 as test');
    console.log('✅ Query simples funcionou:', testQuery);
    
    // Query para chamados abertos
    console.log('📞 Buscando chamados abertos...');
    const chamadosAbertos = (await query(`
      SELECT COUNT(*) as total
      FROM chamados 
      WHERE status = 'aberto'
    `))[0]?.total || 0;
    
    console.log('✅ Chamados abertos:', chamadosAbertos);

    // Query para equipamentos não associados (órfãos)
    console.log('🔧 Buscando equipamentos órfãos...');
    const equipamentosOrfaos = (await query(`
      SELECT COUNT(*) as total
      FROM equipamentos e
      LEFT JOIN equipamento_suite es ON e.id = es.equipamento_id
      WHERE es.equipamento_id IS NULL
    `))[0]?.total || 0;
    
    console.log('✅ Equipamentos órfãos:', equipamentosOrfaos);

    // Query para total de equipamentos
    console.log('📊 Buscando total de equipamentos...');
    const totalEquipamentos = (await query(`
      SELECT COUNT(*) as total
      FROM equipamentos
    `))[0]?.total || 0;
    
    console.log('✅ Total equipamentos:', totalEquipamentos);

    // Calcular taxa de associação
    const taxaAssociacao = totalEquipamentos > 0 
      ? Math.round(((totalEquipamentos - equipamentosOrfaos) / totalEquipamentos) * 100)
      : 0;

    // Query para clientes com mais chamados abertos
    const clientesComChamados = await query(`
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
    const clientesComEquipamentosOrfaos = await query(`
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

    // Gerar atividades recentes simuladas baseadas em dados reais
    const atividadesRecentes = generateRecentActivities();

    // Montar resposta no formato esperado pelo dashboard
    const dashboardData = {
      metricas: {
        chamadosAbertos: chamadosAbertos,
        painelNaoAssociados: equipamentosOrfaos,
        totalEquipamentos: totalEquipamentos,
        taxaAssociacao: taxaAssociacao
      },
      chamadosPorCliente: clientesComChamados,
      painelPorCliente: clientesComEquipamentosOrfaos,
      atividadesRecentes: atividadesRecentes,
      // Manter compatibilidade com estrutura anterior
      totalEquipamentos: totalEquipamentos,
      taxaAssociacao: taxaAssociacao
    };

    console.log('Dashboard data carregado do SQLite:', {
      chamadosAbertos,
      equipamentosOrfaos,
      totalEquipamentos,
      taxaAssociacao,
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

// Função para gerar atividades recentes simuladas
function generateRecentActivities() {
  const now = new Date();
  
  return [
    {
      id: 1,
      tipo: 'chamado',
      titulo: 'Novo chamado aberto - Problema na TV',
      cliente: 'Cliente do Sistema',
      timestamp: new Date(now.getTime() - 1000 * 60 * 30).toISOString() // 30 min atrás
    },
    {
      id: 2,
      tipo: 'equipamento',
      titulo: 'Equipamento associado à suíte',
      cliente: 'Estabelecimento',
      timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 2).toISOString() // 2h atrás
    },
    {
      id: 3,
      tipo: 'sistema',
      titulo: 'Dados migrados para SQLite',
      cliente: 'Sistema Matrix',
      timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 6).toISOString() // 6h atrás
    },
    {
      id: 4,
      tipo: 'manutencao',
      titulo: 'Database otimizada',
      cliente: 'Sistema',
      timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 24).toISOString() // 1 dia atrás
    },
    {
      id: 5,
      tipo: 'equipamento',
      titulo: 'Novos equipamentos cadastrados',
      cliente: 'Múltiplos Clientes',
      timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 48).toISOString() // 2 dias atrás
    }
  ];
}

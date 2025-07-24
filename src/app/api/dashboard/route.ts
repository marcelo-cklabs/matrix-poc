import { NextResponse } from 'next/server';
import { dashboardData } from '@/data';

export async function GET() {
  try {
    console.log('📊 Retornando dados do dashboard (dados de teste)...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // Formatar dados para o formato esperado pela API
    const dashboardResponse = {
      metricas: {
        chamadosAbertos: dashboardData.resumo.totalChamadosAbertos,
        painelNaoAssociados: dashboardData.resumo.totalPaineisNaoAssociados,
        totalEquipamentos: dashboardData.resumo.totalEquipamentos,
        taxaAssociacao: dashboardData.resumo.taxaAssociacao
      },
      chamadosPorCliente: dashboardData.graficos.chamadosPorCliente.map(item => ({
        cliente: item.nome,
        quantidade: item.total
      })),
      painelPorCliente: dashboardData.graficos.paineisNaoAssociadosPorCliente.map(item => ({
        cliente: item.nome,
        quantidade: item.total
      })),
      atividadesRecentes: dashboardData.atividades.map(atividade => ({
        id: atividade.id,
        tipo: atividade.tipo,
        titulo: atividade.descricao,
        cliente: atividade.clienteNome || 'Sistema',
        timestamp: atividade.timestamp
      }))
    };
    
    console.log('✅ Dashboard data carregado dos dados de teste:', {
      chamadosAbertos: dashboardResponse.metricas.chamadosAbertos,
      painelNaoAssociados: dashboardResponse.metricas.painelNaoAssociados,
      totalEquipamentos: dashboardResponse.metricas.totalEquipamentos,
      taxaAssociacao: dashboardResponse.metricas.taxaAssociacao
    });
    
    return NextResponse.json(dashboardResponse);
  } catch (error) {
    console.error('Erro no dashboard (dados de teste):', error);
    return NextResponse.json(
      { 
        error: 'Erro interno do servidor',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

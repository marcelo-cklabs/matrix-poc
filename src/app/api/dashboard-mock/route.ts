import { NextResponse } from 'next/server';

// Dados mockados temporários para o dashboard
const mockDashboardData = {
  metricas: {
    chamadosAbertos: 15,
    painelNaoAssociados: 8,
    totalEquipamentos: 45,
    taxaAssociacao: 82
  },
  chamadosPorCliente: [
    { cliente: 'Hotel Plaza', quantidade: 5 },
    { cliente: 'Pousada Central', quantidade: 4 },
    { cliente: 'Resort Paradise', quantidade: 3 },
    { cliente: 'Motel Estrela', quantidade: 2 },
    { cliente: 'Hotel Business', quantidade: 1 }
  ],
  painelPorCliente: [
    { cliente: 'Hotel Plaza', quantidade: 3 },
    { cliente: 'Resort Paradise', quantidade: 2 },
    { cliente: 'Pousada Central', quantidade: 2 },
    { cliente: 'Motel Estrela', quantidade: 1 }
  ],
  atividadesRecentes: [
    {
      id: 1,
      tipo: 'chamado',
      titulo: 'Novo chamado - TV não liga',
      cliente: 'Hotel Plaza',
      timestamp: new Date(Date.now() - 1800000).toISOString()
    },
    {
      id: 2,
      tipo: 'equipamento',
      titulo: 'Painel associado à suíte 205',
      cliente: 'Pousada Central',
      timestamp: new Date(Date.now() - 7200000).toISOString()
    },
    {
      id: 3,
      tipo: 'sistema',
      titulo: 'Backup automático realizado',
      cliente: 'Sistema',
      timestamp: new Date(Date.now() - 21600000).toISOString()
    }
  ]
};

export async function GET() {
  try {
    console.log('📊 Retornando dados mockados do dashboard...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return NextResponse.json(mockDashboardData);
  } catch (error) {
    console.error('Erro no dashboard mockado:', error);
    return NextResponse.json(
      { 
        error: 'Erro interno do servidor',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

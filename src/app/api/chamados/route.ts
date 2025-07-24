import { NextResponse } from 'next/server';
import { chamados } from '@/data/chamados';

export async function GET() {
  try {
    console.log('📊 Retornando dados mockados de chamados...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 150));
    
    // Formatar dados para o formato esperado
    const chamadosFormatados = chamados.map(chamado => ({
      id: chamado.id,
      clienteId: chamado.clienteId,
      suiteId: chamado.suiteId,
      titulo: chamado.titulo,
      descricao: chamado.descricao,
      status: chamado.status,
      prioridade: chamado.prioridade,
      categoria: chamado.categoria,
      nomeContato: chamado.nomeContato,
      telefoneContato: chamado.telefoneContato,
      emailContato: chamado.emailContato,
      dataAbertura: chamado.dataAbertura,
      dataFechamento: chamado.dataFechamento,
      abertoPor: chamado.abertoPor,
      atribuidoPara: chamado.atribuidoPara
    }));

    console.log('✅ Chamados carregados dos dados de teste:', chamadosFormatados.length);
    return NextResponse.json(chamadosFormatados);
  } catch (error) {
    console.error('Erro ao carregar chamados dos dados de teste:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao carregar dados de chamados',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

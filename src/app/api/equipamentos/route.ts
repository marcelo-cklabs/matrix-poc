import { NextResponse } from 'next/server';
import { equipamentos } from '@/data';

export async function GET() {
  try {
    console.log('📊 Retornando dados mockados de equipamentos...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 150));
    
    // Formatar dados para o formato esperado
    const equipamentosFormatados = equipamentos.map(equipamento => ({
      id: equipamento.id,
      codigo: equipamento.codigo,
      macAddress: equipamento.macAddress,
      tcpIp: equipamento.tcpIp,
      clienteId: equipamento.clienteId,
      suiteId: equipamento.suiteId,
      tipoEquipamentoId: equipamento.tipoEquipamentoId,
      modeloId: equipamento.modeloId,
      firmwareId: equipamento.firmwareId,
      funcoes: equipamento.funcoes,
      tvTe: equipamento.tvTe,
      canaisTv: equipamento.canaisTv,
      nomes: equipamento.nomes,
      cenario: equipamento.cenario,
      defeito: equipamento.defeito,
      livre: equipamento.livre,
      createdAt: equipamento.createdAt,
      updatedAt: equipamento.updatedAt
    }));

    console.log('✅ Equipamentos carregados dos dados de teste:', equipamentosFormatados.length);
    return NextResponse.json(equipamentosFormatados);
  } catch (error) {
    console.error('Erro ao carregar equipamentos dos dados de teste:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao carregar dados de equipamentos',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

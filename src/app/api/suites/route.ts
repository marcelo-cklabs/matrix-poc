import { NextResponse } from 'next/server';
import { suites } from '@/data';

export async function GET() {
  try {
    console.log('📊 Retornando dados mockados de suítes...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 150));
    
    // Formatar dados para o formato esperado
    const suitesFormatadas = suites.map(suite => ({
      id: suite.id,
      clienteId: suite.clienteId,
      categoriaSuiteId: suite.categoriaSuiteId,
      numero: suite.numero,
      descricao: suite.descricao,
      ativo: suite.ativo,
      createdAt: suite.createdAt,
      updatedAt: suite.updatedAt
    }));

    console.log('✅ Suítes carregadas dos dados de teste:', suitesFormatadas.length);
    return NextResponse.json(suitesFormatadas);
  } catch (error) {
    console.error('Erro ao carregar suítes dos dados de teste:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao carregar dados de suítes',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

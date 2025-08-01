import { NextResponse } from 'next/server';
import { locais as suites } from '@/data'; // ✅ COMPATIBILIDADE: usar locais como suites

export async function GET() {
  try {
    console.log('📊 Retornando dados de suítes (compatibilidade - usando locais)...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 150));
    
    // Filtrar apenas locais do tipo "Suite" para compatibilidade
    const suitesCompatibilidade = suites
      .filter(local => {
        // Se tipoLocalId existe, filtrar só por Suite, senão mostrar todos (dados legados)
        return local.tipoLocalId ? local.tipoLocalId === 'tipo-local-001' : true;
      })
      .map(local => ({
        // Mapear campos de Local para Suite (compatibilidade)
        id: local.id,
        clienteId: local.clienteId,
        categoriaSuiteId: local.categoriaSuiteId,
        numero: local.numero,
        descricao: local.descricao,
        ativo: local.ativo,
        createdAt: local.createdAt,
        updatedAt: local.updatedAt,
        
        // Campos adicionais para transição suave
        tipoLocalId: local.tipoLocalId || 'tipo-local-001', // Assumir Suite se não definido
        equipamentos: local.equipamentos || []
      }));

    console.log('✅ Suítes carregadas (compatibilidade):', suitesCompatibilidade.length);
    return NextResponse.json(suitesCompatibilidade);
  } catch (error) {
    console.error('Erro ao carregar suítes (compatibilidade):', error);
    return NextResponse.json(
      { 
        error: 'Erro ao carregar dados de suítes',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}
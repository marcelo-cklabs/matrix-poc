import { NextResponse } from 'next/server';
import { clientes } from '@/data/clientes';

export async function GET() {
  try {
    console.log('📊 Retornando dados mockados de clientes...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 150));
    
    // Formatar dados para o formato esperado
    const clientesFormatados = clientes.map(cliente => ({
      id: cliente.id,
      nome: cliente.nome,
      cnpj: cliente.cnpj,
      telefone: cliente.telefone,
      email: cliente.email,
      enderecoId: cliente.enderecoId,
      grupoEmpresarialId: cliente.grupoEmpresarialId,
      ativo: cliente.ativo,
      createdAt: cliente.createdAt,
      updatedAt: cliente.updatedAt
    }));

    console.log('✅ Clientes carregados dos dados de teste:', clientesFormatados.length);
    return NextResponse.json(clientesFormatados);
  } catch (error) {
    console.error('Erro ao carregar clientes dos dados de teste:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao carregar dados de clientes',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

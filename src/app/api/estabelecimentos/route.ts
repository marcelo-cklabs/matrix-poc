import { NextResponse } from 'next/server';
import { clientes } from '@/data/clientes';

export async function GET() {
  try {
    console.log('📊 Retornando dados mockados de estabelecimentos...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 150));
    
    // Como não temos mais unidades, vamos mapear clientes como estabelecimentos
    const estabelecimentos = clientes.map(cliente => ({
      id: cliente.id,
      clienteId: cliente.id,
      nome: cliente.nome,
      telefone: cliente.telefone,
      endereco: `Cliente ${cliente.nome}`,
      ativo: cliente.ativo,
      fullName: cliente.nome,
      serviceToken: `token_${cliente.id}`,
      cliente: {
        id: cliente.id,
        nome: cliente.nome,
        telefone: cliente.telefone,
        cnpj: cliente.cnpj,
        email: cliente.email
      }
    }));

    console.log('✅ Estabelecimentos carregados dos dados de teste:', estabelecimentos.length);
    return NextResponse.json(estabelecimentos);
  } catch (error) {
    console.error('Erro ao carregar estabelecimentos dos dados de teste:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao carregar dados de estabelecimentos',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

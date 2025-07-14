import { NextResponse } from 'next/server';
import { clientes } from '@/data/clientes';

export async function GET() {
  try {
    console.log('📊 Retornando dados mockados de estabelecimentos...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 150));
    
    // Extrair estabelecimentos dos dados de clientes
    const estabelecimentos = clientes.flatMap(cliente => 
      cliente.unidades.map(unidade => ({
        id: unidade.id,
        clienteId: cliente.id,
        nome: unidade.nome,
        telefone: unidade.telefone || cliente.telefone,
        endereco: `${unidade.endereco.rua}, ${unidade.endereco.numero} - ${unidade.endereco.bairro}, ${unidade.endereco.cidade}/${unidade.endereco.estado}`,
        ativo: true,
        fullName: `${cliente.nome} - ${unidade.nome}`,
        serviceToken: `token_${unidade.id}`,
        cliente: {
          id: cliente.id,
          nome: cliente.nome,
          descricao: cliente.descricao || `Cliente ${cliente.nome}`,
          telefone: cliente.telefone,
          endereco: cliente.endereco,
          identificacao: cliente.cnpj
        }
      }))
    );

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

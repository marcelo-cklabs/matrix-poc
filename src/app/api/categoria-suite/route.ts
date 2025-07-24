import { NextResponse } from 'next/server';
import { categoriasSuite } from '@/data/mock-data';

export async function GET() {
  try {
    console.log('📊 Retornando dados mockados de categorias de suíte...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 150));
    
    // Formatar dados para o formato esperado
    const categoriasFormatadas = categoriasSuite.map(categoria => ({
      id: categoria.id,
      cadastroPadrao: categoria.nome === 'Standard', // Assumir Standard como padrão
      descricao: categoria.nome,
      estabelecimentoId: null, // Categorias globais por enquanto
      dataCriacao: '2024-01-01T00:00:00.000Z',
      ultimaAlteracao: '2024-01-01T00:00:00.000Z',
      criadoPor: 'Sistema',
      alteradoPor: 'Sistema',
      estabelecimentoNome: null,
      clienteNome: null
    }));

    console.log('✅ Categorias de suíte carregadas dos dados de teste:', categoriasFormatadas.length);
    return NextResponse.json(categoriasFormatadas);
  } catch (error) {
    console.error('Erro ao carregar categorias de suíte dos dados de teste:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao carregar dados de categorias de suíte',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

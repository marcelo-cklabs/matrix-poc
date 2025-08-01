import { NextRequest, NextResponse } from 'next/server';
import { tiposLocal } from '@/data';
import { TipoLocal } from '@/types';

// ===== GET - LISTAR TIPOS DE LOCAL =====
export async function GET() {
  try {
    console.log('📊 Buscando tipos de local...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Filtrar apenas tipos ativos
    const tiposAtivos = tiposLocal.filter(tipo => tipo.ativo);
    
    // Ordenar por nome
    const tiposOrdenados = tiposAtivos.sort((a, b) => a.nome.localeCompare(b.nome));
    
    console.log(`✅ Encontrados ${tiposOrdenados.length} tipos de local ativos`);
    return NextResponse.json(tiposOrdenados);
    
  } catch (error) {
    console.error('❌ Erro ao buscar tipos de local:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao carregar tipos de local',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

// ===== POST - CRIAR NOVO TIPO DE LOCAL =====
export async function POST(request: NextRequest) {
  try {
    console.log('🆕 Criando novo tipo de local...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 150));
    
    // Ler dados do body da requisição
    const body = await request.json();
    const { nome, descricao } = body;
    
    // Validações obrigatórias
    if (!nome || nome.trim() === '') {
      return NextResponse.json(
        { error: 'Nome é obrigatório' },
        { status: 400 }
      );
    }
    
    if (!descricao || descricao.trim() === '') {
      return NextResponse.json(
        { error: 'Descrição é obrigatória' },
        { status: 400 }
      );
    }
    
    // Verificar se nome já existe
    const nomeExiste = tiposLocal.some(
      tipo => tipo.nome.toLowerCase() === nome.trim().toLowerCase() && tipo.ativo
    );
    
    if (nomeExiste) {
      return NextResponse.json(
        { error: 'Já existe um tipo de local com este nome' },
        { status: 409 }
      );
    }
    
    // Gerar novo ID (em produção seria auto-increment do banco)
    const novoId = `tipo-local-${String(tiposLocal.length + 1).padStart(3, '0')}`;
    
    // Criar novo tipo de local
    const novoTipoLocal: TipoLocal = {
      id: novoId,
      nome: nome.trim(),
      descricao: descricao.trim(),
      ativo: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Adicionar ao array (em produção seria INSERT no banco)
    tiposLocal.push(novoTipoLocal);
    
    console.log(`✅ Tipo de local criado: ${novoTipoLocal.nome} (ID: ${novoTipoLocal.id})`);
    return NextResponse.json(novoTipoLocal, { status: 201 });
    
  } catch (error) {
    console.error('❌ Erro ao criar tipo de local:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao criar tipo de local',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

// ===== PUT - EDITAR TIPO DE LOCAL =====
export async function PUT(request: NextRequest) {
  try {
    console.log('✏️ Editando tipo de local...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 150));
    
    // Ler dados do body da requisição
    const body = await request.json();
    const { id, nome, descricao, ativo } = body;
    
    // Validações obrigatórias
    if (!id) {
      return NextResponse.json(
        { error: 'ID é obrigatório para edição' },
        { status: 400 }
      );
    }
    
    if (!nome || nome.trim() === '') {
      return NextResponse.json(
        { error: 'Nome é obrigatório' },
        { status: 400 }
      );
    }
    
    if (!descricao || descricao.trim() === '') {
      return NextResponse.json(
        { error: 'Descrição é obrigatória' },
        { status: 400 }
      );
    }
    
    // Encontrar tipo de local existente
    const indice = tiposLocal.findIndex(tipo => tipo.id === id);
    
    if (indice === -1) {
      return NextResponse.json(
        { error: 'Tipo de local não encontrado' },
        { status: 404 }
      );
    }
    
    // Verificar se nome já existe em outro tipo
    const nomeExisteEmOutro = tiposLocal.some(
      tipo => tipo.id !== id && 
               tipo.nome.toLowerCase() === nome.trim().toLowerCase() && 
               tipo.ativo
    );
    
    if (nomeExisteEmOutro) {
      return NextResponse.json(
        { error: 'Já existe outro tipo de local com este nome' },
        { status: 409 }
      );
    }
    
    // Verificar se não é um tipo pré-definido sendo desativado
    const tiposPredefinidos = ['Suite', 'Recepção', 'Lavanderia', 'Cozinha'];
    const tipoAtual = tiposLocal[indice];
    
    if (tiposPredefinidos.includes(tipoAtual.nome) && ativo === false) {
      return NextResponse.json(
        { error: 'Não é possível desativar tipos de local pré-definidos' },
        { status: 400 }
      );
    }
    
    // Atualizar tipo de local
    tiposLocal[indice] = {
      ...tipoAtual,
      nome: nome.trim(),
      descricao: descricao.trim(),
      ativo: ativo !== undefined ? ativo : tipoAtual.ativo,
      updatedAt: new Date().toISOString()
    };
    
    console.log(`✅ Tipo de local editado: ${tiposLocal[indice].nome} (ID: ${id})`);
    return NextResponse.json(tiposLocal[indice]);
    
  } catch (error) {
    console.error('❌ Erro ao editar tipo de local:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao editar tipo de local',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

// ===== DELETE - DESATIVAR TIPO DE LOCAL =====
export async function DELETE(request: NextRequest) {
  try {
    console.log('🗑️ Desativando tipo de local...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 150));
    
    // Obter ID da URL ou body
    const { searchParams } = new URL(request.url);
    let id = searchParams.get('id');
    
    // Se não veio na URL, tentar no body
    if (!id) {
      const body = await request.json();
      id = body.id;
    }
    
    if (!id) {
      return NextResponse.json(
        { error: 'ID é obrigatório para exclusão' },
        { status: 400 }
      );
    }
    
    // Encontrar tipo de local
    const indice = tiposLocal.findIndex(tipo => tipo.id === id);
    
    if (indice === -1) {
      return NextResponse.json(
        { error: 'Tipo de local não encontrado' },
        { status: 404 }
      );
    }
    
    const tipoLocal = tiposLocal[indice];
    
    // Verificar se não é um tipo pré-definido
    const tiposPredefinidos = ['Suite', 'Recepção', 'Lavanderia', 'Cozinha'];
    
    if (tiposPredefinidos.includes(tipoLocal.nome)) {
      return NextResponse.json(
        { error: 'Não é possível excluir tipos de local pré-definidos' },
        { status: 400 }
      );
    }
    
    // TODO: Verificar se existem locais usando este tipo
    // Em produção, fazer consulta ao banco para verificar relacionamentos
    
    // Desativar ao invés de deletar (soft delete)
    tiposLocal[indice] = {
      ...tipoLocal,
      ativo: false,
      updatedAt: new Date().toISOString()
    };
    
    console.log(`✅ Tipo de local desativado: ${tipoLocal.nome} (ID: ${id})`);
    return NextResponse.json({ 
      message: 'Tipo de local desativado com sucesso',
      id: id
    });
    
  } catch (error) {
    console.error('❌ Erro ao desativar tipo de local:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao desativar tipo de local',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}
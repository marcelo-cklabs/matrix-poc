import { NextRequest, NextResponse } from 'next/server';
import { locais, tiposLocal, categoriasSuite } from '@/data';
import { Local } from '@/types';

// ===== GET - LISTAR LOCAIS =====
export async function GET(request: NextRequest) {
  try {
    console.log('📊 Buscando locais...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 150));
    
    // Obter parâmetros de filtro da URL
    const { searchParams } = new URL(request.url);
    const clienteId = searchParams.get('clienteId');
    const tipoLocalId = searchParams.get('tipoLocalId');
    const categoriaSuiteId = searchParams.get('categoriaSuiteId');
    const ativo = searchParams.get('ativo');
    const numero = searchParams.get('numero');
    
    // Filtrar locais
    let locaisFiltrados = locais;
    
    // Filtro por cliente
    if (clienteId) {
      locaisFiltrados = locaisFiltrados.filter(local => local.clienteId === clienteId);
    }
    
    // Filtro por tipo de local
    if (tipoLocalId) {
      locaisFiltrados = locaisFiltrados.filter(local => local.tipoLocalId === tipoLocalId);
    }
    
    // Filtro por categoria de suite (só funciona quando tipo = Suite)
    if (categoriaSuiteId) {
      locaisFiltrados = locaisFiltrados.filter(local => 
        local.categoriaSuiteId === categoriaSuiteId
      );
    }
    
    // Filtro por status ativo/inativo
    if (ativo !== null) {
      const isAtivo = ativo === 'true';
      locaisFiltrados = locaisFiltrados.filter(local => local.ativo === isAtivo);
    }
    
    // Filtro por número (busca parcial)
    if (numero) {
      locaisFiltrados = locaisFiltrados.filter(local => 
        local.numero.toLowerCase().includes(numero.toLowerCase())
      );
    }
    
    // Enriquecer dados com informações relacionadas
    const locaisEnriquecidos = locaisFiltrados.map(local => {
      // Buscar informações do tipo de local
      const tipoLocal = tiposLocal.find(tipo => tipo.id === local.tipoLocalId);
      
      // Buscar informações da categoria de suite (se aplicável)
      let categoria = null;
      if (local.categoriaSuiteId) {
        categoria = categoriasSuite.find(cat => cat.id === local.categoriaSuiteId);
      }
      
      return {
        id: local.id,
        clienteId: local.clienteId,
        tipoLocalId: local.tipoLocalId,
        tipoLocal: tipoLocal ? {
          id: tipoLocal.id,
          nome: tipoLocal.nome,
          descricao: tipoLocal.descricao
        } : null,
        numero: local.numero,
        descricao: local.descricao,
        ativo: local.ativo,
        
        // Categoria de suite (só quando tipo = Suite)
        categoriaSuiteId: local.categoriaSuiteId || null,
        categoria: categoria ? {
          id: categoria.id,
          nome: categoria.nome,
          descricao: categoria.descricao,
          categoriaGlobal: categoria.categoriaGlobal
        } : null,
        
        // Informações de equipamentos
        totalEquipamentos: local.equipamentos?.length || 0,
        
        // Timestamps
        createdAt: local.createdAt,
        updatedAt: local.updatedAt
      };
    });
    
    // Ordenar por cliente e depois por número
    const locaisOrdenados = locaisEnriquecidos.sort((a, b) => {
      if (a.clienteId !== b.clienteId) {
        return a.clienteId.localeCompare(b.clienteId);
      }
      return a.numero.localeCompare(b.numero, undefined, { numeric: true });
    });
    
    console.log(`✅ Encontrados ${locaisOrdenados.length} locais`);
    
    // Retornar com metadados
    return NextResponse.json({
      data: locaisOrdenados,
      meta: {
        total: locaisOrdenados.length,
        filters: {
          clienteId,
          tipoLocalId,
          categoriaSuiteId,
          ativo,
          numero
        }
      }
    });
    
  } catch (error) {
    console.error('❌ Erro ao buscar locais:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao carregar locais',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

// ===== POST - CRIAR NOVO LOCAL =====
export async function POST(request: NextRequest) {
  try {
    console.log('🆕 Criando novo local...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // Ler dados do body da requisição
    const body = await request.json();
    const { 
      clienteId, 
      tipoLocalId, 
      numero, 
      descricao, 
      categoriaSuiteId 
    } = body;
    
    // Validações obrigatórias
    if (!clienteId || clienteId.trim() === '') {
      return NextResponse.json(
        { error: 'Cliente é obrigatório' },
        { status: 400 }
      );
    }
    
    if (!tipoLocalId || tipoLocalId.trim() === '') {
      return NextResponse.json(
        { error: 'Tipo de local é obrigatório' },
        { status: 400 }
      );
    }
    
    if (!numero || numero.trim() === '') {
      return NextResponse.json(
        { error: 'Número do local é obrigatório' },
        { status: 400 }
      );
    }
    
    // Verificar se tipo de local existe e está ativo
    const tipoLocal = tiposLocal.find(tipo => tipo.id === tipoLocalId && tipo.ativo);
    if (!tipoLocal) {
      return NextResponse.json(
        { error: 'Tipo de local não encontrado ou inativo' },
        { status: 400 }
      );
    }
    
    // Verificar se número já existe para o mesmo cliente
    const numeroExiste = locais.some(
      local => local.clienteId === clienteId && 
               local.numero === numero.trim() && 
               local.ativo
    );
    
    if (numeroExiste) {
      return NextResponse.json(
        { error: 'Já existe um local com este número para este cliente' },
        { status: 409 }
      );
    }
    
    // Validação especial: se tipo = Suite, categoria é obrigatória
    if (tipoLocal.nome === 'Suite' && !categoriaSuiteId) {
      return NextResponse.json(
        { error: 'Categoria de suíte é obrigatória para locais do tipo Suite' },
        { status: 400 }
      );
    }
    
    // Validação: se não é Suite, não deve ter categoria
    if (tipoLocal.nome !== 'Suite' && categoriaSuiteId) {
      return NextResponse.json(
        { error: 'Categoria de suíte só pode ser definida para locais do tipo Suite' },
        { status: 400 }
      );
    }
    
    // Se tem categoria, verificar se existe
    if (categoriaSuiteId) {
      const categoria = categoriasSuite.find(cat => cat.id === categoriaSuiteId);
      if (!categoria) {
        return NextResponse.json(
          { error: 'Categoria de suíte não encontrada' },
          { status: 400 }
        );
      }
    }
    
    // Gerar novo ID (em produção seria auto-increment do banco)
    const novoId = `local-${String(locais.length + 1).padStart(3, '0')}-01`;
    
    // Criar novo local
    const novoLocal: Local = {
      id: novoId,
      clienteId: clienteId.trim(),
      tipoLocalId: tipoLocalId.trim(),
      numero: numero.trim(),
      descricao: descricao?.trim() || null,
      ativo: true,
      categoriaSuiteId: categoriaSuiteId || undefined,
      equipamentos: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Adicionar ao array (em produção seria INSERT no banco)
    locais.push(novoLocal);
    
    console.log(`✅ Local criado: ${novoLocal.numero} (ID: ${novoLocal.id})`);
    return NextResponse.json(novoLocal, { status: 201 });
    
  } catch (error) {
    console.error('❌ Erro ao criar local:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao criar local',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

// ===== PUT - EDITAR LOCAL =====
export async function PUT(request: NextRequest) {
  try {
    console.log('✏️ Editando local...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // Ler dados do body da requisição
    const body = await request.json();
    const { 
      id, 
      tipoLocalId, 
      numero, 
      descricao, 
      ativo, 
      categoriaSuiteId 
    } = body;
    
    // Validações obrigatórias
    if (!id) {
      return NextResponse.json(
        { error: 'ID é obrigatório para edição' },
        { status: 400 }
      );
    }
    
    if (!numero || numero.trim() === '') {
      return NextResponse.json(
        { error: 'Número do local é obrigatório' },
        { status: 400 }
      );
    }
    
    // Encontrar local existente
    const indice = locais.findIndex(local => local.id === id);
    
    if (indice === -1) {
      return NextResponse.json(
        { error: 'Local não encontrado' },
        { status: 404 }
      );
    }
    
    const localAtual = locais[indice];
    
    // Se mudou o tipo de local, validar
    if (tipoLocalId && tipoLocalId !== localAtual.tipoLocalId) {
      const tipoLocal = tiposLocal.find(tipo => tipo.id === tipoLocalId && tipo.ativo);
      if (!tipoLocal) {
        return NextResponse.json(
          { error: 'Tipo de local não encontrado ou inativo' },
          { status: 400 }
        );
      }
    }
    
    // Obter tipo de local atual ou novo
    const tipoLocalFinal = tipoLocalId || localAtual.tipoLocalId;
    const tipoLocal = tiposLocal.find(tipo => tipo.id === tipoLocalFinal);
    
    // Validação especial: se tipo = Suite, categoria é obrigatória
    if (tipoLocal?.nome === 'Suite') {
      const categoriaFinal = categoriaSuiteId !== undefined ? categoriaSuiteId : localAtual.categoriaSuiteId;
      if (!categoriaFinal) {
        return NextResponse.json(
          { error: 'Categoria de suíte é obrigatória para locais do tipo Suite' },
          { status: 400 }
        );
      }
    }
    
    // Validação: se não é Suite, não deve ter categoria
    if (tipoLocal?.nome !== 'Suite' && categoriaSuiteId) {
      return NextResponse.json(
        { error: 'Categoria de suíte só pode ser definida para locais do tipo Suite' },
        { status: 400 }
      );
    }
    
    // Verificar se número já existe em outro local do mesmo cliente
    const numeroExisteEmOutro = locais.some(
      local => local.id !== id && 
               local.clienteId === localAtual.clienteId && 
               local.numero === numero.trim() && 
               local.ativo
    );
    
    if (numeroExisteEmOutro) {
      return NextResponse.json(
        { error: 'Já existe outro local com este número para este cliente' },
        { status: 409 }
      );
    }
    
    // Atualizar local
    locais[indice] = {
      ...localAtual,
      tipoLocalId: tipoLocalId || localAtual.tipoLocalId,
      numero: numero.trim(),
      descricao: descricao !== undefined ? (descricao?.trim() || null) : localAtual.descricao,
      ativo: ativo !== undefined ? ativo : localAtual.ativo,
      categoriaSuiteId: tipoLocal?.nome === 'Suite' 
        ? (categoriaSuiteId !== undefined ? categoriaSuiteId : localAtual.categoriaSuiteId)
        : undefined,
      updatedAt: new Date().toISOString()
    };
    
    console.log(`✅ Local editado: ${locais[indice].numero} (ID: ${id})`);
    return NextResponse.json(locais[indice]);
    
  } catch (error) {
    console.error('❌ Erro ao editar local:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao editar local',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}

// ===== DELETE - DESATIVAR LOCAL =====
export async function DELETE(request: NextRequest) {
  try {
    console.log('🗑️ Desativando local...');
    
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
    
    // Encontrar local
    const indice = locais.findIndex(local => local.id === id);
    
    if (indice === -1) {
      return NextResponse.json(
        { error: 'Local não encontrado' },
        { status: 404 }
      );
    }
    
    const local = locais[indice];
    
    // TODO: Verificar se existem equipamentos associados
    // Em produção, fazer consulta ao banco para verificar relacionamentos
    
    // Desativar ao invés de deletar (soft delete)
    locais[indice] = {
      ...local,
      ativo: false,
      updatedAt: new Date().toISOString()
    };
    
    console.log(`✅ Local desativado: ${local.numero} (ID: ${id})`);
    return NextResponse.json({ 
      message: 'Local desativado com sucesso',
      id: id
    });
    
  } catch (error) {
    console.error('❌ Erro ao desativar local:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao desativar local',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}
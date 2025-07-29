import { NextRequest, NextResponse } from 'next/server';
import { locais, tiposLocal, categoriasSuite } from '@/data';
import { clientes } from '@/data/clientes';

// ===== GET - ESTATÍSTICAS DOS LOCAIS =====
export async function GET(request: NextRequest) {
  try {
    console.log('📈 Calculando estatísticas dos locais...');
    
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Obter parâmetros de filtro da URL
    const { searchParams } = new URL(request.url);
    const clienteId = searchParams.get('clienteId');
    
    // Filtrar locais se necessário
    let locaisFiltrados = locais;
    if (clienteId) {
      locaisFiltrados = locaisFiltrados.filter(local => local.clienteId === clienteId);
    }
    
    // ===== ESTATÍSTICAS GERAIS =====
    const totalLocais = locaisFiltrados.length;
    const locaisAtivos = locaisFiltrados.filter(local => local.ativo).length;
    const locaisInativos = totalLocais - locaisAtivos;
    
    // ===== ESTATÍSTICAS POR TIPO DE LOCAL =====
    const estatisticasPorTipo = tiposLocal
      .filter(tipo => tipo.ativo)
      .map(tipo => {
        const locaisDoTipo = locaisFiltrados.filter(local => local.tipoLocalId === tipo.id);
        const ativosDoTipo = locaisDoTipo.filter(local => local.ativo).length;
        
        return {
          tipoLocal: {
            id: tipo.id,
            nome: tipo.nome,
            descricao: tipo.descricao
          },
          total: locaisDoTipo.length,
          ativos: ativosDoTipo,
          inativos: locaisDoTipo.length - ativosDoTipo,
          percentual: totalLocais > 0 ? Number(((locaisDoTipo.length / totalLocais) * 100).toFixed(1)) : 0
        };
      })
      .sort((a, b) => b.total - a.total); // Ordenar por quantidade decrescente
    
    // ===== ESTATÍSTICAS POR CLIENTE =====
    const estatisticasPorCliente = clientes
      .filter(cliente => cliente.ativo)
      .map(cliente => {
        const locaisDoCliente = locaisFiltrados.filter(local => local.clienteId === cliente.id);
        const ativosDoCliente = locaisDoCliente.filter(local => local.ativo).length;
        
        // Distribuição por tipo para este cliente
        const distribuicaoTipos = tiposLocal
          .filter(tipo => tipo.ativo)
          .map(tipo => ({
            tipoLocal: tipo.nome,
            quantidade: locaisDoCliente.filter(local => local.tipoLocalId === tipo.id).length
          }))
          .filter(dist => dist.quantidade > 0);
        
        return {
          cliente: {
            id: cliente.id,
            nome: cliente.nome
          },
          total: locaisDoCliente.length,
          ativos: ativosDoCliente,
          inativos: locaisDoCliente.length - ativosDoCliente,
          distribuicaoTipos
        };
      })
      .filter(stat => stat.total > 0) // Só clientes que têm locais
      .sort((a, b) => b.total - a.total); // Ordenar por quantidade decrescente
    
    // ===== ESTATÍSTICAS DE SUÍTES (ESPECÍFICAS) =====
    const locaisSuite = locaisFiltrados.filter(local => {
      const tipo = tiposLocal.find(t => t.id === local.tipoLocalId);
      return tipo?.nome === 'Suite';
    });
    
    const estatisticasSuites = categoriasSuite.map(categoria => {
      const suitesCategoria = locaisSuite.filter(local => local.categoriaSuiteId === categoria.id);
      const ativasCategoria = suitesCategoria.filter(local => local.ativo).length;
      
      return {
        categoria: {
          id: categoria.id,
          nome: categoria.nome,
          descricao: categoria.descricao,
          categoriaGlobal: categoria.categoriaGlobal
        },
        total: suitesCategoria.length,
        ativas: ativasCategoria,
        inativas: suitesCategoria.length - ativasCategoria,
        percentual: locaisSuite.length > 0 
          ? Number(((suitesCategoria.length / locaisSuite.length) * 100).toFixed(1)) 
          : 0
      };
    })
    .filter(stat => stat.total > 0) // Só categorias que estão sendo usadas
    .sort((a, b) => b.total - a.total);
    
    // ===== TOP 5 CLIENTES =====
    const top5Clientes = estatisticasPorCliente.slice(0, 5);
    
    // ===== CRESCIMENTO (SIMULADO - em produção seria baseado em datas) =====
    const crescimentoSimulado = {
      ultimoMes: Math.floor(Math.random() * 5) + 1, // 1-5 novos locais
      ultimoTrimestre: Math.floor(Math.random() * 15) + 5, // 5-20 novos locais
      anoAtual: Math.floor(Math.random() * 50) + 20 // 20-70 novos locais
    };
    
    const estatisticas = {
      geral: {
        totalLocais,
        locaisAtivos,
        locaisInativos,
        taxaAtivacao: totalLocais > 0 ? Number(((locaisAtivos / totalLocais) * 100).toFixed(1)) : 0
      },
      porTipo: estatisticasPorTipo,
      porCliente: {
        total: estatisticasPorCliente.length,
        dados: estatisticasPorCliente,
        top5: top5Clientes
      },
      suites: {
        total: locaisSuite.length,
        ativas: locaisSuite.filter(l => l.ativo).length,
        porCategoria: estatisticasSuites
      },
      crescimento: crescimentoSimulado,
      ultimaAtualizacao: new Date().toISOString()
    };
    
    console.log(`✅ Estatísticas calculadas - ${totalLocais} locais analisados`);
    return NextResponse.json(estatisticas);
    
  } catch (error) {
    console.error('❌ Erro ao calcular estatísticas dos locais:', error);
    return NextResponse.json(
      { 
        error: 'Erro ao calcular estatísticas',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    );
  }
}
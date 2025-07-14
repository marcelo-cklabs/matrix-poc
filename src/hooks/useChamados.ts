'use client'

import { useState, useMemo, useEffect } from 'react'
import { Chamado, UsuarioEcxus, Cliente, EstatisticasChamados } from '@/types'

// Hook para gerenciar dados de chamados
export function useChamados(
  chamadosIniciais: Chamado[],
  usuarioAtual?: UsuarioEcxus | null
) {
  const [chamados, setChamados] = useState<Chamado[]>(chamadosIniciais)
  const [loading, setLoading] = useState(false)

  // Filtrar chamados baseado nas permissões do usuário
  const chamadosPermitidos = useMemo(() => {
    if (!usuarioAtual) return chamados

    // Gerente vê todos os chamados
    if (usuarioAtual.perfil === 'gerente_suporte') {
      return chamados
    }

    // Técnico vê apenas chamados atribuídos a ele ou sem atribuição
    if (usuarioAtual.perfil === 'tecnico_suporte') {
      return chamados.filter(chamado => 
        !chamado.atribuidoPara || chamado.atribuidoPara === usuarioAtual.id
      )
    }

    return chamados
  }, [chamados, usuarioAtual])

  // Função para buscar chamado por ID
  const buscarChamado = (id: string): Chamado | undefined => {
    return chamadosPermitidos.find(c => c.id === id)
  }

  // Função para atualizar chamado
  const atualizarChamado = async (
    chamadoId: string, 
    dadosAtualizados: Partial<Chamado>
  ): Promise<boolean> => {
    setLoading(true)
    
    try {
      // Simular delay de API
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setChamados(prevChamados => 
        prevChamados.map(chamado => 
          chamado.id === chamadoId 
            ? { 
                ...chamado, 
                ...dadosAtualizados,
                updatedAt: new Date().toISOString(),
                updatedBy: usuarioAtual?.id || ''
              }
            : chamado
        )
      )
      
      return true
    } catch (error) {
      console.error('Erro ao atualizar chamado:', error)
      return false
    } finally {
      setLoading(false)
    }
  }

  // Função para criar novo chamado
  const criarChamado = async (novosChamado: Omit<Chamado, 'id' | 'createdAt' | 'updatedAt'>): Promise<string | null> => {
    setLoading(true)
    
    try {
      // Simular delay de API
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const chamadoId = `chamado-${Date.now()}`
      const chamadoCompleto: Chamado = {
        ...novosChamado,
        id: chamadoId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      
      setChamados(prevChamados => [chamadoCompleto, ...prevChamados])
      
      return chamadoId
    } catch (error) {
      console.error('Erro ao criar chamado:', error)
      return null
    } finally {
      setLoading(false)
    }
  }

  // Função para alterar status
  const alterarStatus = async (
    chamadoId: string,
    novoStatus: Chamado['status'],
    observacoes?: string
  ): Promise<boolean> => {
    const chamado = buscarChamado(chamadoId)
    if (!chamado) return false

    const dadosAtualizados: Partial<Chamado> = {
      status: novoStatus
    }

    // Adicionar timestamps específicos baseado no status
    const agora = new Date().toISOString()
    
    switch (novoStatus) {
      case 'atribuido':
        if (!chamado.dataAtribuicao) {
          dadosAtualizados.dataAtribuicao = agora
        }
        break
      case 'em_andamento':
        if (!chamado.dataInicio) {
          dadosAtualizados.dataInicio = agora
        }
        break
      case 'resolvido':
        if (!chamado.dataResolucao) {
          dadosAtualizados.dataResolucao = agora
        }
        break
      case 'fechado':
        if (!chamado.dataFechamento) {
          dadosAtualizados.dataFechamento = agora
          // Calcular tempo de resolução
          const abertura = new Date(chamado.dataAbertura)
          const fechamento = new Date(agora)
          dadosAtualizados.tempoResolucao = Math.floor((fechamento.getTime() - abertura.getTime()) / (1000 * 60))
        }
        break
    }

    return await atualizarChamado(chamadoId, dadosAtualizados)
  }

  // Função para atribuir chamado
  const atribuirChamado = async (
    chamadoId: string,
    usuarioId: string | null
  ): Promise<boolean> => {
    const dadosAtualizados: Partial<Chamado> = {
      atribuidoPara: usuarioId || undefined
    }

    // Se está atribuindo pela primeira vez, adicionar data de atribuição
    if (usuarioId) {
      const chamado = buscarChamado(chamadoId)
      if (chamado && !chamado.dataAtribuicao) {
        dadosAtualizados.dataAtribuicao = new Date().toISOString()
        dadosAtualizados.status = 'atribuido'
      }
    }

    return await atualizarChamado(chamadoId, dadosAtualizados)
  }

  // Função para alterar prioridade
  const alterarPrioridade = async (
    chamadoId: string,
    novaPrioridade: Chamado['prioridade']
  ): Promise<boolean> => {
    return await atualizarChamado(chamadoId, { prioridade: novaPrioridade })
  }

  return {
    chamados: chamadosPermitidos,
    loading,
    buscarChamado,
    criarChamado,
    atualizarChamado,
    alterarStatus,
    atribuirChamado,
    alterarPrioridade
  }
}

// Hook para filtros de chamados
export function useFiltrosChamados(chamados: Chamado[]) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFiltro, setStatusFiltro] = useState<string>('__todos__')
  const [prioridadeFiltro, setPrioridadeFiltro] = useState<string>('__todos__')
  const [categoriaFiltro, setCategoriaFiltro] = useState<string>('__todos__')
  const [responsavelFiltro, setResponsavelFiltro] = useState<string>('__todos__')
  const [clienteFiltro, setClienteFiltro] = useState<string>('__todos__')
  const [ordenacao, setOrdenacao] = useState<'recente' | 'antigo' | 'prioridade'>('recente')

  // Aplicar filtros
  const chamadosFiltrados = useMemo(() => {
    let resultado = chamados.filter(chamado => {
      // Filtro de busca por texto
      const matchText = !searchTerm || 
        chamado.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        chamado.descricao.toLowerCase().includes(searchTerm.toLowerCase()) ||
        chamado.nomeContato.toLowerCase().includes(searchTerm.toLowerCase()) ||
        chamado.id.toLowerCase().includes(searchTerm.toLowerCase())

      // Filtro por status
      const matchStatus = statusFiltro === '__todos__' || chamado.status === statusFiltro

      // Filtro por prioridade
      const matchPrioridade = prioridadeFiltro === '__todos__' || chamado.prioridade === prioridadeFiltro

      // Filtro por categoria
      const matchCategoria = categoriaFiltro === '__todos__' || chamado.categoria === categoriaFiltro

      // Filtro por responsável
      const matchResponsavel = responsavelFiltro === '__todos__' || 
        (responsavelFiltro === '__sem_responsavel__' && !chamado.atribuidoPara) ||
        chamado.atribuidoPara === responsavelFiltro

      // Filtro por cliente
      const matchCliente = clienteFiltro === '__todos__' || chamado.clienteId === clienteFiltro

      return matchText && matchStatus && matchPrioridade && matchCategoria && matchResponsavel && matchCliente
    })

    // Aplicar ordenação
    return resultado.sort((a, b) => {
      switch (ordenacao) {
        case 'recente':
          return new Date(b.dataAbertura).getTime() - new Date(a.dataAbertura).getTime()
        case 'antigo':
          return new Date(a.dataAbertura).getTime() - new Date(b.dataAbertura).getTime()
        case 'prioridade':
          const prioridadeOrdem = { critica: 4, alta: 3, media: 2, baixa: 1 }
          return prioridadeOrdem[b.prioridade] - prioridadeOrdem[a.prioridade]
        default:
          return 0
      }
    })
  }, [
    chamados, 
    searchTerm, 
    statusFiltro, 
    prioridadeFiltro, 
    categoriaFiltro, 
    responsavelFiltro,
    clienteFiltro,
    ordenacao
  ])

  // Limpar todos os filtros
  const limparFiltros = () => {
    setSearchTerm('')
    setStatusFiltro('__todos__')
    setPrioridadeFiltro('__todos__')
    setCategoriaFiltro('__todos__')
    setResponsavelFiltro('__todos__')
    setClienteFiltro('__todos__')
  }

  // Verificar se há filtros ativos
  const temFiltrosAtivos = searchTerm || 
    statusFiltro !== '__todos__' || 
    prioridadeFiltro !== '__todos__' || 
    categoriaFiltro !== '__todos__' || 
    responsavelFiltro !== '__todos__' ||
    clienteFiltro !== '__todos__'

  return {
    // Estados dos filtros
    searchTerm,
    statusFiltro,
    prioridadeFiltro,
    categoriaFiltro,
    responsavelFiltro,
    clienteFiltro,
    ordenacao,
    
    // Setters
    setSearchTerm,
    setStatusFiltro,
    setPrioridadeFiltro,
    setCategoriaFiltro,
    setResponsavelFiltro,
    setClienteFiltro,
    setOrdenacao,
    
    // Dados filtrados
    chamadosFiltrados,
    
    // Funções utilitárias
    limparFiltros,
    temFiltrosAtivos
  }
}

// Hook para estatísticas de chamados
export function useEstatisticasChamados(
  chamados: Chamado[],
  clientes: Cliente[],
  usuarios: UsuarioEcxus[]
): EstatisticasChamados {
  return useMemo(() => {
    const total = chamados.length
    const abertos = chamados.filter(c => c.status === 'aberto').length
    const atribuidos = chamados.filter(c => c.status === 'atribuido').length
    const emAndamento = chamados.filter(c => c.status === 'em_andamento').length
    const aguardandoCliente = chamados.filter(c => c.status === 'aguardando_cliente').length
    const resolvidos = chamados.filter(c => c.status === 'resolvido').length
    const fechados = chamados.filter(c => c.status === 'fechado').length

    // Tempo médio de resolução (apenas chamados fechados)
    const chamadosFechados = chamados.filter(c => c.status === 'fechado' && c.tempoResolucao)
    const tempoMedio = chamadosFechados.length > 0
      ? chamadosFechados.reduce((soma, c) => soma + (c.tempoResolucao || 0), 0) / (chamadosFechados.length * 60) // converter para horas
      : 0

    // Por categoria
    const hardware = chamados.filter(c => c.categoria === 'hardware').length
    const software = chamados.filter(c => c.categoria === 'software').length

    // Por prioridade
    const critica = chamados.filter(c => c.prioridade === 'critica').length
    const alta = chamados.filter(c => c.prioridade === 'alta').length
    const media = chamados.filter(c => c.prioridade === 'media').length
    const baixa = chamados.filter(c => c.prioridade === 'baixa').length

    // Por usuário
    const chamadosPorUsuario = usuarios.map(usuario => ({
      usuarioId: usuario.id,
      nome: usuario.nome,
      total: chamados.filter(c => c.atribuidoPara === usuario.id).length
    })).filter(item => item.total > 0)

    // Por cliente
    const chamadosPorCliente = clientes.map(cliente => ({
      clienteId: cliente.id,
      nome: cliente.nome,
      total: chamados.filter(c => c.clienteId === cliente.id).length
    })).filter(item => item.total > 0)
    .sort((a, b) => b.total - a.total)

    return {
      totalChamados: total,
      chamadosAbertos: abertos,
      chamadosAtribuidos: atribuidos,
      chamadosEmAndamento: emAndamento,
      chamadosAguardandoCliente: aguardandoCliente,
      chamadosResolvidos: resolvidos,
      chamadosFechados: fechados,
      tempoMedioResolucao: tempoMedio,
      hardware,
      software,
      critica,
      alta,
      media,
      baixa,
      chamadosPorUsuario,
      chamadosPorCliente
    }
  }, [chamados, clientes, usuarios])
}

// Hook para validações de chamados
export function useValidacoesChamados() {
  
  // Validar se o usuário pode alterar o chamado
  const podeAlterarChamado = (
    chamado: Chamado,
    usuario: UsuarioEcxus | null
  ): boolean => {
    if (!usuario) return false

    // Gerente pode alterar qualquer chamado
    if (usuario.perfil === 'gerente_suporte') return true

    // Técnico só pode alterar chamados atribuídos a ele ou sem atribuição
    if (usuario.perfil === 'tecnico_suporte') {
      return !chamado.atribuidoPara || chamado.atribuidoPara === usuario.id
    }

    return false
  }

  // Validar se o usuário pode atribuir chamados
  const podeAtribuirChamados = (usuario: UsuarioEcxus | null): boolean => {
    return usuario?.perfil === 'gerente_suporte'
  }

  // Validar se o usuário pode fechar chamados
  const podeFecharChamado = (
    chamado: Chamado,
    usuario: UsuarioEcxus | null
  ): boolean => {
    if (!usuario) return false

    // Gerente pode fechar qualquer chamado
    if (usuario.perfil === 'gerente_suporte') return true

    // Técnico pode fechar apenas chamados atribuídos a ele
    if (usuario.perfil === 'tecnico_suporte') {
      return chamado.atribuidoPara === usuario.id
    }

    return false
  }

  // Validar transições de status
  const podeAlterarStatus = (
    statusAtual: Chamado['status'],
    novoStatus: Chamado['status'],
    usuario: UsuarioEcxus | null
  ): boolean => {
    if (!usuario) return false

    // Transições permitidas
    const transicoesPermitidas: Record<Chamado['status'], Chamado['status'][]> = {
      'aberto': ['atribuido', 'em_andamento', 'fechado'],
      'atribuido': ['em_andamento', 'aberto', 'fechado'],
      'em_andamento': ['resolvido', 'aguardando_cliente', 'atribuido', 'fechado'],
      'aguardando_cliente': ['em_andamento', 'resolvido', 'fechado'],
      'resolvido': ['fechado', 'em_andamento'],
      'fechado': [] // Chamados fechados não podem ser alterados
    }

    const transicoesValidas = transicoesPermitidas[statusAtual] || []
    if (!transicoesValidas.includes(novoStatus)) {
      return false
    }

    // Apenas gerentes podem fechar chamados diretamente
    if (novoStatus === 'fechado' && usuario.perfil !== 'gerente_suporte') {
      return false
    }

    return true
  }

  return {
    podeAlterarChamado,
    podeAtribuirChamados,
    podeFecharChamado,
    podeAlterarStatus
  }
}

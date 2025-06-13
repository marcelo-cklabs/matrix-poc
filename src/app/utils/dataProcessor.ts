import { Cliente, Unidade, Suite, TipoSuite, Equipamento, Chamado, DashboardStats } from '../types'

// Interfaces para os dados do SQLite
interface ClienteRaw {
  id: number
  nome: string
  descricao: string
  telefone: string
  endereco: string
  identificacao?: string
}

interface EstabelecimentoRaw {
  id: number
  clienteId: number
  nome: string
  telefone: string
  endereco: string
  ativo: boolean
  fullName: string
  serviceToken: string
  cliente: ClienteRaw
}

interface SuiteRaw {
  id: number
  estabelecimentoId: number
  numero: string  // Mapeado de descricao
  categoriaId?: number
  ativo: boolean
  categoria?: {
    id: number
    nome: string
    descricao: string
    cadastroPadrao: boolean
  }
}

interface EquipamentoRaw {
  id: string
  codigo: string
  tipoEquipamento: string
  modelo: string
  firmware: string
  macAddress: string
  funcoes: string
  tvTe: string
  canaisTv: string
  nomes: string
  cenario: string
  suiteId?: string
}

interface ChamadoRaw {
  id: string
  clienteId: string
  unidadeId: string
  suiteId?: string
  titulo: string
  descricao: string
  status: 'aberto' | 'em_andamento' | 'fechado'
  prioridade: 'baixa' | 'media' | 'alta' | 'critica'
  dataAbertura: string
  dataFechamento?: string
}

// Função para gerar CNPJ fictício baseado no ID
function gerarCNPJFicticio(id: number): string {
  const base = String(id).padStart(8, '0')
  return `${base.substring(0,2)}.${base.substring(2,5)}.${base.substring(5,8)}/0001-${String(id % 100).padStart(2, '0')}`
}

// Função para gerar email baseado no nome
function gerarEmail(nome: string): string {
  const dominio = nome.toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .substring(0, 10)
  return `contato@${dominio}.com.br`
}

// Função para parsear endereço
function parsearEndereco(enderecoCompleto: string) {
  // Tentar extrair informações do endereço completo
  const partes = enderecoCompleto.split(',').map(p => p.trim())
  
  return {
    rua: partes[0] || '',
    numero: '',
    bairro: partes[1] || '',
    cidade: partes[partes.length - 2] || '',
    estado: partes[partes.length - 1]?.split(' ').pop() || '',
    cep: ''
  }
}

// Função para converter categoria do SQLite para TipoSuite
function converterCategoria(categoria: SuiteRaw['categoria']): TipoSuite {
  if (!categoria) {
    return { id: '1', nome: 'Standard', descricao: 'Suíte padrão' }
  }
  
  return {
    id: String(categoria.id),
    nome: categoria.nome || categoria.descricao || 'Sem categoria',
    descricao: categoria.descricao || categoria.nome || 'Categoria sem descrição'
  }
}

export class DataProcessor {
  static async carregarDadosReais(): Promise<{
    clientes: Cliente[]
    equipamentos: Equipamento[]
    chamados: Chamado[]
    stats: DashboardStats
  }> {
    try {
      // Carregar dados das APIs SQLite
      const [clientesRaw, estabelecimentosRaw, suitesRaw, equipamentosRaw, chamadosRaw] = await Promise.all([
        fetch('/api/clientes').then(r => r.json()) as Promise<ClienteRaw[]>,
        fetch('/api/estabelecimentos').then(r => r.json()) as Promise<EstabelecimentoRaw[]>,
        fetch('/api/suites').then(r => r.json()) as Promise<SuiteRaw[]>,
        fetch('/api/equipamentos').then(r => r.json()) as Promise<EquipamentoRaw[]>,
        fetch('/api/chamados').then(r => r.json()) as Promise<ChamadoRaw[]>
      ])

      console.log('Dados carregados do SQLite:', {
        clientes: clientesRaw.length,
        estabelecimentos: estabelecimentosRaw.length,
        suites: suitesRaw.length,
        equipamentos: equipamentosRaw.length,
        chamados: chamadosRaw.length
      })

      // Processar clientes e suas unidades
      const clientesProcessados = this.processarClientes(clientesRaw, estabelecimentosRaw, suitesRaw)
      
      // Equipamentos já vêm processados da API
      const equipamentosProcessados = equipamentosRaw
      
      // Chamados já vêm processados da API
      const chamadosProcessados = chamadosRaw
      
      // Calcular estatísticas do dashboard
      const stats = this.calcularEstatisticas(clientesProcessados, equipamentosProcessados, chamadosProcessados)

      return {
        clientes: clientesProcessados,
        equipamentos: equipamentosProcessados,
        chamados: chamadosProcessados,
        stats
      }
    } catch (error) {
      console.error('Erro ao carregar dados do SQLite:', error)
      throw error
    }
  }

  private static processarClientes(
    clientesRaw: ClienteRaw[], 
    estabelecimentosRaw: EstabelecimentoRaw[], 
    suitesRaw: SuiteRaw[]
  ): Cliente[] {
    const clientesMap = new Map<number, Cliente>()

    // Primeiro, criar os clientes únicos
    clientesRaw.forEach(clienteRaw => {
      if (!clientesMap.has(clienteRaw.id)) {
        clientesMap.set(clienteRaw.id, {
          id: String(clienteRaw.id),
          nome: clienteRaw.nome,
          identificacao: clienteRaw.identificacao || gerarCNPJFicticio(clienteRaw.id),
          telefone: clienteRaw.telefone || '(00) 0000-0000',
          email: gerarEmail(clienteRaw.nome),
          endereco: clienteRaw.endereco || 'Endereço não informado',
          unidades: []
        })
      }
    })

    // Processar estabelecimentos (unidades)
    estabelecimentosRaw.forEach(estabelecimento => {
      const cliente = clientesMap.get(estabelecimento.clienteId)
      if (cliente) {
        // Buscar suítes desta unidade
        const suitesUnidade = suitesRaw
          .filter(suite => suite.estabelecimentoId === estabelecimento.id)
          .map(suiteRaw => ({
            id: String(suiteRaw.id),
            unidadeId: String(estabelecimento.id),
            numero: suiteRaw.numero || String(suiteRaw.id), // Usar numero ou ID como fallback
            tipoSuite: converterCategoria(suiteRaw.categoria), // CORRIGIDO: usar categoria
            equipamentos: [] // Será preenchido depois se necessário
          }))

        const unidade: Unidade = {
          id: String(estabelecimento.id),
          clienteId: String(estabelecimento.clienteId),
          nome: estabelecimento.nome,
          endereco: parsearEndereco(estabelecimento.endereco),
          suites: suitesUnidade
        }

        cliente.unidades.push(unidade)
      }
    })

    return Array.from(clientesMap.values())
  }

  private static calcularEstatisticas(
    clientes: Cliente[], 
    equipamentos: Equipamento[], 
    chamados: Chamado[]
  ): DashboardStats {
    const totalChamadosAbertos = chamados.filter(c => c.status === 'aberto').length
    const totalPaineisNaoAssociados = equipamentos.filter(eq => !eq.suiteId).length

    // Agrupar chamados por cliente
    const chamadosPorCliente = chamados
      .filter(chamado => chamado.status === 'aberto')
      .reduce((acc, chamado) => {
        const cliente = clientes.find(c => c.id === chamado.clienteId)
        if (cliente) {
          acc[cliente.nome] = (acc[cliente.nome] || 0) + 1
        }
        return acc
      }, {} as Record<string, number>)

    const clientesComChamados = Object.entries(chamadosPorCliente)
      .map(([cliente, quantidade]) => ({ cliente, quantidade }))
      .sort((a, b) => b.quantidade - a.quantidade)

    // Agrupar equipamentos não associados por cliente
    const equipamentosPorCliente = equipamentos
      .filter(eq => !eq.suiteId)
      .reduce((acc, equipamento) => {
        // Buscar cliente através das unidades
        for (const cliente of clientes) {
          for (const unidade of cliente.unidades) {
            // Assumir que equipamentos estão relacionados a estabelecimentos/unidades
            // Por simplicidade, distribuir equipamentos entre clientes
            if (!acc[cliente.nome]) {
              acc[cliente.nome] = 0
            }
            acc[cliente.nome]++
            break
          }
        }
        return acc
      }, {} as Record<string, number>)

    const clientesComPaineisNaoAssociados = Object.entries(equipamentosPorCliente)
      .map(([cliente, quantidade]) => ({ cliente, quantidade }))
      .sort((a, b) => b.quantidade - a.quantidade)
      .slice(0, 5) // Top 5

    return {
      totalChamadosAbertos,
      totalPaineisNaoAssociados,
      clientesComChamados,
      clientesComPaineisNaoAssociados
    }
  }
}

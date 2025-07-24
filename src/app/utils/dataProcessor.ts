import { Cliente, Suite, CategoriaSuite, Equipamento, Chamado, DashboardStats } from '@/types'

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

// Função para converter categoria do SQLite para CategoriaSuite
function converterCategoria(categoria: SuiteRaw['categoria']): CategoriaSuite {
  if (!categoria) {
    return { 
      id: '1', 
      nome: 'Standard', 
      descricao: 'Suíte padrão',
      clienteId: undefined,
      categoriaGlobal: true
    }
  }
  
  return {
    id: String(categoria.id),
    nome: categoria.nome || categoria.descricao || 'Sem categoria',
    descricao: categoria.descricao || categoria.nome || 'Categoria sem descrição',
    clienteId: undefined,
    categoriaGlobal: true
  }
}

export class DataProcessor {
  static async carregarDadosReais(): Promise<{
    clientes: Cliente[]
    equipamentos: Equipamento[]
    chamados: Chamado[]
    stats: DashboardStats
  }> {
    // Como não temos API externa, vamos retornar dados mockados
    console.log('Carregando dados de teste...')
    
    // Simular delay de API
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // Retornar dados mockados simples
    const clientes: Cliente[] = []
    const equipamentos: Equipamento[] = []
    const chamados: Chamado[] = []
    
    const stats: DashboardStats = {
      totalChamadosAbertos: 0,
      totalPaineisNaoAssociados: 0,
      totalEquipamentos: 0,
      taxaAssociacao: 0,
      chamadosEmAndamento: 0,
      chamadosResolvidos: 0,
      tempoMedioResolucao: 0
    }

    return {
      clientes,
      equipamentos,
      chamados,
      stats
    }
  }
}

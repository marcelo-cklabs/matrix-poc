export interface Cliente {
  id: string;
  nome: string;
  identificacao: string;
  telefone: string;
  email: string;
  endereco: string;
  unidades: Unidade[];
}

export interface Unidade {
  id: string;
  clienteId: string;
  nome: string;
  endereco: {
    rua: string;
    numero: string;
    bairro: string;
    cidade: string;
    estado: string;
    cep: string;
  };
  suites: Suite[];
}

export interface Suite {
  id: string;
  unidadeId: string;
  numero: string;
  tipoSuite: TipoSuite;
  equipamentos: string[]; // IDs dos equipamentos
}

export interface TipoSuite {
  id: string;
  nome: string; // "Presidencial", "Luxo", "Standard"
  descricao: string;
}

export interface Equipamento {
  id: string;
  codigo: string;
  tipoEquipamento: string; // AR, Central, etc.
  modelo: string;
  firmware: string;
  macAddress: string;
  funcoes: string;
  tvTe: string;
  canaisTv: string;
  nomes: string;
  cenario: string;
  suiteId?: string; // null se não associado
}

export interface Chamado {
  id: string;
  clienteId: string;
  unidadeId: string;
  suiteId?: string;
  titulo: string;
  descricao: string;
  status: 'aberto' | 'em_andamento' | 'fechado';
  prioridade: 'baixa' | 'media' | 'alta' | 'critica';
  dataAbertura: string;
  dataFechamento?: string;
}

export interface DashboardStats {
  totalChamadosAbertos: number;
  totalPaineisNaoAssociados: number;
  clientesComChamados: Array<{
    cliente: string;
    quantidade: number;
  }>;
  clientesComPaineisNaoAssociados: Array<{
    cliente: string;
    quantidade: number;
  }>;
}

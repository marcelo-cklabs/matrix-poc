// ===== GRUPO EMPRESARIAL =====

export interface GrupoEmpresarial {
  id: string;
  nome: string;
  ativo: boolean;
  clientes: Cliente[];
  // Campos de auditoria
  createdAt: string;
  updatedAt: string;
}

// ===== CLIENTE (ESTRUTURA ATUALIZADA) =====

export interface Cliente {
  id: string;
  nome: string;
  cnpj: string;
  telefone: string;
  email: string;
  // Endereço do cliente (motel/hotel)
  enderecoId: string;
  endereco?: Endereco;
  // Referência opcional ao grupo
  grupoEmpresarialId?: string;
  grupoEmpresarial?: GrupoEmpresarial;
  ativo: boolean;
  // Cliente agora tem locais ao invés de suítes
  locais: Local[];
  // Campos de auditoria
  createdAt: string;
  updatedAt: string;
}

// ===== ENDEREÇO =====

export interface Endereco {
  id: string;
  logradouro: string;
  numero: string;
  complemento?: string;
  bairro: string;
  codigoPostal: string; // CEP (Brasil) ou Código Postal (outros países)
  cidadeId: string;
  // Referências para exibição (populadas via join)
  cidade?: Cidade;
  estado?: Estado;
  pais?: Pais;
  // Campos de auditoria
  createdAt: string;
  updatedAt: string;
}

// ===== ENTIDADES GEOGRÁFICAS =====

export interface Pais {
  id: string;
  nome: string;
  codigo: string; // "BR", "US", etc.
}

export interface Estado {
  id: string;
  nome: string;
  sigla: string; // "GO", "SP", etc.
  paisId: string;
}

export interface Cidade {
  id: string;
  nome: string;
  estadoId: string;
  paisId: string;
}

// ===== TIPO DE LOCAL (NOVA INTERFACE) =====

export interface TipoLocal {
  id: string;
  nome: string; // "Suite", "Recepção", "Lavanderia", "Cozinha"
  descricao: string;
  ativo: boolean;
  // Campos de auditoria
  createdAt: string;
  updatedAt: string;
}

// ===== LOCAL (ANTIGA SUÍTE - ESTRUTURA ATUALIZADA) =====

export interface Local {
  id: string;
  clienteId: string; // Liga diretamente ao cliente
  tipoLocalId: string; // Nova propriedade obrigatória
  numero: string;
  descricao?: string;
  ativo: boolean;
  
  // Categoria de suíte - OPCIONAL, só quando tipoLocalId = "Suite"
  categoriaSuiteId?: string;
  categoria?: CategoriaSuite;
  
  // Relacionamentos
  equipamentos: Equipamento[];
  tipoLocal?: TipoLocal;
  
  // Campos de auditoria
  createdAt: string;
  updatedAt: string;
}

// ===== CATEGORIA DE SUÍTE (MANTIDA PARA COMPATIBILIDADE) =====

export interface CategoriaSuite {
  id: string;
  nome: string;
  descricao: string;
  clienteId?: string; // null para categorias globais
  categoriaGlobal: boolean;
}

// ===== EQUIPAMENTO (ESTRUTURA ATUALIZADA) =====

export interface Equipamento {
  id: string;
  codigo: string;
  macAddress: string;
  tcpIp?: string; // IP do equipamento na rede interna
  clienteId: string; // Liga diretamente ao cliente
  localId?: string; // ATUALIZADO: era suiteId, agora é localId - null = equipamento não associado
  tipoEquipamentoId: string;
  modeloId?: string;
  firmwareId?: string;
  funcoes?: string;
  tvTe?: string;
  canaisTv?: string;
  nomes?: string;
  cenario?: string;
  defeito: boolean;
  livre: boolean;
  // Campos de auditoria
  createdAt: string;
  updatedAt: string;
}

// ===== TIPOS DE EQUIPAMENTO =====

export interface TipoEquipamento {
  id: string;
  nome: string;
  descricao: string;
  ativo: boolean;
}

export interface ModeloEquipamento {
  id: string;
  tipoEquipamentoId: string;
  nome: string;
  fabricante: string;
  ativo: boolean;
}

export interface FirmwareEquipamento {
  id: string;
  modeloId: string;
  versao: string;
  dataLancamento: string;
  ativo: boolean;
}

// ===== USUÁRIOS DA ECXUS =====

export interface UsuarioEcxus {
  id: string;
  nome: string;
  email: string;
  perfil: 'gerente_suporte' | 'tecnico_suporte';
  ativo: boolean;
  telefone?: string;
  ultimoLogin?: string;
  // Campos de auditoria
  createdAt: string;
  updatedAt: string;
}

// ===== CHAMADOS (ESTRUTURA ATUALIZADA) =====

export interface Chamado {
  id: string;
  // Informações do cliente
  clienteId: string;
  localId?: string; // ATUALIZADO: era suiteId, agora é localId - opcional, pode ser chamado geral
  equipamentoId?: string; // opcional - pode não estar relacionado a equipamento específico
  
  // Informações do problema
  titulo: string;
  descricao: string;
  categoria: 'hardware' | 'software';
  prioridade: 'baixa' | 'media' | 'alta' | 'critica';
  
  // Informações de contato
  nomeContato: string; // Quem do cliente entrou em contato
  telefoneContato?: string;
  emailContato?: string;
  
  // Status e atribuição
  status: 'aberto' | 'atribuido' | 'em_andamento' | 'aguardando_cliente' | 'resolvido' | 'fechado';
  abertoPor: string; // ID do usuário Ecxus que abriu
  atribuidoPara?: string; // ID do usuário Ecxus responsável atual
  
  // Datas e tempo
  dataAbertura: string;
  dataAtribuicao?: string;
  dataInicio?: string; // quando mudou para "em_andamento"
  dataResolucao?: string; // quando mudou para "resolvido"
  dataFechamento?: string;
  tempoResolucao?: number; // em minutos (dataFechamento - dataAbertura)
  
  // Relacionamentos
  cliente?: Cliente;
  local?: Local; // ATUALIZADO: era suite, agora é local
  equipamento?: Equipamento;
  abertoPorUsuario?: UsuarioEcxus;
  responsavel?: UsuarioEcxus;
  historico: HistoricoChamado[];
  
  // Campos de auditoria
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

// ===== HISTÓRICO DE CHAMADOS =====

export interface HistoricoChamado {
  id: string;
  chamadoId: string;
  usuarioId: string; // ID do usuário Ecxus que fez a alteração
  
  // Mudanças de status
  statusAnterior?: string;
  statusNovo?: string;
  
  // Mudanças de atribuição
  atribuidoAnterior?: string; // ID do usuário anterior
  atribuidoNovo?: string; // ID do novo usuário
  
  // Mudanças de prioridade
  prioridadeAnterior?: string;
  prioridadeNova?: string;
  
  // Observações/comentários
  observacoes: string;
  tipoAcao: 'abertura' | 'status' | 'atribuicao' | 'prioridade' | 'comentario' | 'fechamento';
  
  // Data e hora da ação
  dataHora: string;
  
  // Relacionamentos
  usuario?: UsuarioEcxus;
  
  // Campos de auditoria
  createdAt: string;
  createdBy: string;
}

// ===== ESTATÍSTICAS DE CHAMADOS =====

export interface EstatisticasChamados {
  totalChamados: number;
  chamadosAbertos: number;
  chamadosAtribuidos: number;
  chamadosEmAndamento: number;
  chamadosAguardandoCliente: number;
  chamadosResolvidos: number;
  chamadosFechados: number;
  tempoMedioResolucao: number; // em horas
  
  // Por categoria
  hardware: number;
  software: number;
  
  // Por prioridade
  critica: number;
  alta: number;
  media: number;
  baixa: number;
  
  // Por usuário
  chamadosPorUsuario: { usuarioId: string; nome: string; total: number }[];
  
  // Por cliente
  chamadosPorCliente: { clienteId: string; nome: string; total: number }[];
}

// ===== DADOS PARA DASHBOARD =====

export interface DashboardData {
  resumo: {
    totalChamadosAbertos: number;
    totalPaineisNaoAssociados: number;
    totalEquipamentos: number;
    taxaAssociacao: number;
    // Métricas de chamados
    chamadosEmAndamento: number;
    chamadosResolvidos: number;
    tempoMedioResolucao: number; // em horas
  };
  graficos: {
    chamadosPorCliente: { nome: string; total: number }[];
    paineisNaoAssociadosPorCliente: { nome: string; total: number }[];
    // Gráficos de chamados
    chamadosPorStatus: { status: string; total: number }[];
    chamadosPorCategoria: { categoria: string; total: number }[];
    chamadosPorPrioridade: { prioridade: string; total: number }[];
  };
  atividades: AtividadeRecente[];
}

export interface AtividadeRecente {
  id: string;
  tipo: 'chamado_aberto' | 'chamado_fechado' | 'chamado_atribuido' | 'equipamento_associado' | 'cliente_cadastrado';
  descricao: string;
  timestamp: string;
  clienteNome?: string;
  usuarioNome?: string;
}

// ===== NAVEGAÇÃO E UI =====

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

// ===== HIERARQUIA INFO (ATUALIZADA) =====

export interface HierarquiaInfo {
  grupoEmpresarial?: { id: string; nome: string };
  cliente: { id: string; nome: string };
  local?: { id: string; numero: string }; // ATUALIZADO: era suite, agora é local
}

// ===== COMPATIBILIDADE TEMPORÁRIA =====

/** @deprecated Use Local - mantido para compatibilidade temporária durante migração */
export type Suite = Local;

/** @deprecated Use DashboardData['resumo'] - mantido para compatibilidade */
export type DashboardStats = DashboardData['resumo'];

// ===== NOTAS DE MIGRAÇÃO =====

/*
MIGRAÇÃO SUITE → LOCAL:

1. ✅ Suite renomeada para Local
2. ✅ Adicionado TipoLocal com tipos pré-definidos
3. ✅ Campo tipoLocalId obrigatório em Local
4. ✅ Campo categoriaSuiteId opcional (só quando tipoLocalId = "Suite")
5. ✅ Equipamento.suiteId → Equipamento.localId
6. ✅ Chamado.suiteId → Chamado.localId
7. ✅ Cliente.suites → Cliente.locais
8. ✅ Mantida compatibilidade temporária com alias Suite = Local

HIERARQUIA ATUALIZADA:
GrupoEmpresarial → Cliente → Local (com TipoLocal)

REGRA DE NEGÓCIO:
- Se Local.tipoLocalId = "Suite" → deve ter categoriaSuiteId preenchido
- Se Local.tipoLocalId ≠ "Suite" → categoriaSuiteId deve ser null/undefined
*/
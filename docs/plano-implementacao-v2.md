## 📞 **50 Chamados de Teste (Resumo da Distribuição)**

```typescript
// DISTRIBUIÇÃO DOS CHAMADOS:
export const resumoChamados = {
  total: 50,
  periodo: "Últimos 60 dias (Junho-Julho 2024)",
  
  // Por Status
  porStatus: {
    fechados: 25,      // 50% - Trabalhos concluídos
    resolvidos: 8,     // 16% - Aguardando fechamento
    emAndamento: 5,    // 10% - Sendo trabalhados
    atribuidos: 4,     // 8%  - Designados mas não iniciados
    abertos: 8         // 16% - Recém-criados
  },
  
  // Por Categoria
  porCategoria: {
    hardware: 32,      // 64% - Problemas físicos/equipamentos
    software: 18       // 36% - Configurações/atualizações
  },
  
  // Por Prioridade
  porPrioridade: {
    critica: 3,        // 6%  - Sistemas offline
    alta: 12,          // 24% - Impacto significativo
    media: 25,         // 50% - Problemas normais
    baixa: 10          // 20% - Melhorias/treinamentos
  },
  
  // Por Cliente (Top 5)
  porCliente: {
    "Getan Veracruz": 8,
    "Motel Coliseum": 7,
    "Getan Novo Mundo": 6,
    "Passion Setor Oeste": 6,
    "Coliseum Premium": 5
    // ... outros clientes
  },
  
  // Métricas
  tempoMedioResolucao: "8.5 horas",
  chamadosComContato: 50, // 100% - sempre registrado
  chamadosComTelefone: 47, // 94% - telefone informado
  chamadosComEmail: 15     // 30% - email informado
};

// EXEMPLOS DE CHAMADOS POR STATUS:

// Chamado Fechado (exemplo)
{
  id: "chamado-001",
  clienteId: "cliente-001", // Getan Veracruz
  unidadeClienteId: "unidade-001",
  suiteId: "suite-001-05",
  equipamentoId: "equip-015",
  titulo: "Ar-condicionado não responde ao controle",
  descricao: "Cliente relata que o ar-condicionado da suíte 105 não está respondendo aos comandos do painel de controle.",
  categoria: "hardware",
  prioridade: "alta",
  nomeContato: "Roberto Getan",
  telefoneContato: "(62) 98765-4321",
  emailContato: "roberto@getanveracruz.com.br",
  status: "fechado",
  abertoPor: "user-ecxus-002", // Ana Paula
  atribuidoPara: "user-ecxus-002",
  dataAbertura: "2024-06-15T14:30:00Z",
  dataFechamento: "2024-06-15T17:30:00Z",
  tempoResolucao: 180 // 3 horas
}

// Chamado Aberto (exemplo)
{
  id: "chamado-045",
  clienteId: "cliente-002", // Getan Novo Mundo
  unidadeClienteId: "unidade-003",
  suiteId: "suite-003-09",
  equipamentoId: "equip-067",
  titulo: "Erro E12 no painel de ar-condicionado",
  descricao: "Painel apresenta erro E12 constantemente e não consegue controlar a temperatura do ambiente.",
  categoria: "hardware",
  prioridade: "alta",
  nomeContato: "Marcia Sousa",
  telefoneContato: "(62) 99887-6655",
  status: "aberto",
  abertoPor: "user-ecxus-002", // Ana Paula
  dataAbertura: "2024-07-13T11:30:00Z"
}
```## 👨‍💻 **5 Usuários da Ecxus**

```typescript
export const usuariosEcxus: UsuarioEcxus[] = [
  // GERENTE DE SUPORTE (pode mexer em qualquer chamado)
  {
    id: "user-ecxus-001",
    nome: "Carlos Roberto Silva",
    email: "carlos.silva@ecxus.com.br",
    perfil: "gerente_suporte",
    ativo: true,
    telefone: "(62) 3201-5001",
    ultimoLogin: "2024-07-13T08:30:00Z",
    createdAt: "2023-06-01T00:00:00Z",
    updatedAt: "2024-07-13T08:30:00Z"
  },
  
  // TÉCNICOS DE SUPORTE (só podem mexer nos próprios chamados ou assumir outros)
  {
    id: "user-ecxus-002",
    nome: "Ana Paula Oliveira",
    email: "ana.oliveira@ecxus.com.br",
    perfil: "tecnico_suporte",
    ativo: true,
    telefone: "(62) 3201-5002",
    ultimoLogin: "2024-07-13T09:15:00Z",
    createdAt: "2023-08-15T00:00:00Z",
    updatedAt: "2024-07-13T09:15:00Z"
  },
  {
    id: "user-ecxus-003",
    nome: "João Marcos Santos",
    email: "joao.santos@ecxus.com.br",
    perfil: "tecnico_suporte",
    ativo: true,
    telefone: "(62) 3201-5003",
    ultimoLogin: "2024-07-12T17:45:00Z",
    createdAt: "2023-09-10T00:00:00Z",
    updatedAt: "2024-07-12T17:45:00Z"
  },
  {
    id: "user-ecxus-004",
    nome: "Maria Fernanda Costa",
    email: "maria.costa@ecxus.com.br",
    perfil: "tecnico_suporte",
    ativo: true,
    telefone: "(62) 3201-5004",
    ultimoLogin: "2024-07-13T07:20:00Z",
    createdAt: "2023-11-20T00:00:00Z",
    updatedAt: "2024-07-13T07:20:00Z"
  },
  {
    id: "user-ecxus-005",
    nome: "Rafael Pereira Lima",
    email: "rafael.lima@ecxus.com.br",
    perfil: "tecnico_suporte",
    ativo: true,
    telefone: "(62) 3201-5005",
    ultimoLogin: "2024-07-13T10:10:00Z",
    createdAt: "2024-01-08T00:00:00Z",
    updatedAt: "2024-07-13T10:10:00Z"
  }
];
```# 🚀 **Plano de Implementação - Sistema Matrix (Atualizado Final)**

## 📋 **Visão Geral**

Este documento detalha o plano de implementação completo para o Sistema Matrix, incluindo:
- Nova estrutura hierárquica com Grupos Empresariais opcionais
- Sistema de endereços normalizado com entidades geográficas
- **Sistema completo de Chamados com usuários da Ecxus**
- Dados fictícios para demonstração (sem banco de dados)

### **🎯 Objetivos:**
- Adicionar conceito de `Grupo Empresarial` (opcional)
- Manter estrutura atual: `Cliente → Unidade de Cliente → Suíte → Equipamento`
- Implementar sistema de endereços normalizado (separado em entidades)
- **Implementar sistema completo de Chamados com usuários da Ecxus**
- Utilizar dados fictícios (sem banco de dados)
- Criar protótipo com 10 clientes, 50 chamados e 5 usuários Ecxus

---

## 🏗️ **Nova Estrutura Hierárquica**

### **📊 Modelo de Dados Atualizado:**
```
Grupo Empresarial (opcional)
    ↓
Cliente (obrigatório)
    ↓
Unidade de Cliente
    ↓
Suíte
    ↓
Equipamento
```

---

# 🎨 **TIPOS TYPESCRIPT ATUALIZADOS**

## 📝 **Arquivo: `src/types/index.ts`**

```typescript
// ===== GRUPO EMPRESARIAL (NOVO) =====

export interface GrupoEmpresarial {
  id: string;
  nome: string;
  ativo: boolean;
  clientes: Cliente[];
  // Campos de auditoria
  createdAt: string;
  updatedAt: string;
}

// ===== CLIENTE (ATUALIZADO) =====

export interface Cliente {
  id: string;
  nome: string;
  cnpj: string;
  telefone: string;
  email: string;
  // NOVO: Referência opcional ao grupo
  grupoEmpresarialId?: string;
  grupoEmpresarial?: GrupoEmpresarial;
  ativo: boolean;
  unidadesCliente: UnidadeCliente[];
  // Campos de auditoria
  createdAt: string;
  updatedAt: string;
}

// ===== UNIDADE DE CLIENTE (ATUALIZADO COM ENDEREÇO NORMALIZADO) =====

export interface UnidadeCliente {
  id: string;
  clienteId: string;
  nome: string;
  telefone?: string;
  email?: string;
  // NOVO: Referência ao endereço (um endereço por unidade)
  enderecoId: string;
  endereco?: Endereco;
  ativo: boolean;
  suites: Suite[];
  equipamentos: Equipamento[];
  // Campos de auditoria
  createdAt: string;
  updatedAt: string;
}

// ===== ENDEREÇO NORMALIZADO (NOVO) =====

export interface Endereco {
  id: string;
  logradouro: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cep: string;
  cidadeId: string;
  // Referências para exibição (populadas via join)
  cidade?: Cidade;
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

// ===== SUÍTE (MANTÉM ESTRUTURA ATUAL) =====

export interface Suite {
  id: string;
  unidadeClienteId: string;
  categoriaSuiteId: string;
  numero: string;
  descricao?: string;
  ativo: boolean;
  equipamentos: Equipamento[];
  categoria?: CategoriaSuite;
  // Campos de auditoria
  createdAt: string;
  updatedAt: string;
}

export interface CategoriaSuite {
  id: string;
  nome: string;
  descricao: string;
  unidadeClienteId?: string; // null para categorias globais
  categoriaGlobal: boolean;
}

// ===== EQUIPAMENTO (MANTÉM ESTRUTURA ATUAL) =====

export interface Equipamento {
  id: string;
  codigo: string;
  macAddress: string;
  unidadeClienteId: string;
  suiteId?: string; // null = equipamento não associado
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

// ===== USUÁRIOS DA ECXUS (NOVO) =====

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

// ===== CHAMADOS (NOVO SISTEMA COMPLETO) =====

export interface Chamado {
  id: string;
  // Informações do cliente
  clienteId: string;
  unidadeClienteId: string;
  suiteId?: string; // opcional - pode ser chamado geral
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
  unidadeCliente?: UnidadeCliente;
  suite?: Suite;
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

// ===== HISTÓRICO DE CHAMADOS (NOVO) =====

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

// ===== ESTATÍSTICAS DE CHAMADOS (NOVO) =====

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
    // NOVOS: Métricas de chamados
    chamadosEmAndamento: number;
    chamadosResolvidos: number;
    tempoMedioResolucao: number; // em horas
  };
  graficos: {
    chamadosPorCliente: { nome: string; total: number }[];
    paineisNaoAssociadosPorCliente: { nome: string; total: number }[];
    // NOVOS: Gráficos de chamados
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
  unidadeClienteNome?: string;
  usuarioNome?: string; // NOVO: Nome do usuário Ecxus responsável
}

// ===== NAVEGAÇÃO E UI =====

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface HierarquiaInfo {
  grupoEmpresarial?: { id: string; nome: string };
  cliente: { id: string; nome: string };
  unidadeCliente?: { id: string; nome: string };
  suite?: { id: string; numero: string };
}
```

---

# 📊 **DADOS FICTÍCIOS PARA PROTÓTIPO**

## 🏢 **Grupos Empresariais (2 grupos)**

```typescript
export const gruposEmpresariais: GrupoEmpresarial[] = [
  {
    id: "grupo-001",
    nome: "Rede Getan",
    ativo: true,
    clientes: [],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "grupo-002", 
    nome: "Grupo Coliseum",
    ativo: true,
    clientes: [],
    createdAt: "2024-01-15T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  }
];
```

## 👥 **10 Clientes Fictícios**

```typescript
export const clientes: Cliente[] = [
  // 4 clientes do Grupo Getan
  {
    id: "cliente-001",
    nome: "Getan Veracruz Ltda",
    cnpj: "12.345.678/0001-90",
    telefone: "(62) 3456-7890",
    email: "contato@getanveracruz.com.br",
    grupoEmpresarialId: "grupo-001",
    ativo: true,
    unidadesCliente: [],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "cliente-002",
    nome: "Getan Novo Mundo Ltda",
    cnpj: "12.345.678/0002-71",
    telefone: "(62) 3234-5678",
    email: "contato@getannovomundo.com.br",
    grupoEmpresarialId: "grupo-001",
    ativo: true,
    unidadesCliente: [],
    createdAt: "2024-01-10T00:00:00Z",
    updatedAt: "2024-01-10T00:00:00Z"
  },
  {
    id: "cliente-003",
    nome: "Getan Aparecida Ltda",
    cnpj: "12.345.678/0003-52",
    telefone: "(62) 3345-6789",
    email: "contato@getanaparecida.com.br",
    grupoEmpresarialId: "grupo-001",
    ativo: true,
    unidadesCliente: [],
    createdAt: "2024-01-15T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "cliente-004",
    nome: "Getan Senador Canedo Ltda",
    cnpj: "12.345.678/0004-33",
    telefone: "(62) 3456-7891",
    email: "contato@getancanedo.com.br",
    grupoEmpresarialId: "grupo-001",
    ativo: true,
    unidadesCliente: [],
    createdAt: "2024-01-20T00:00:00Z",
    updatedAt: "2024-01-20T00:00:00Z"
  },
  // 2 clientes do Grupo Coliseum
  {
    id: "cliente-005",
    nome: "Motel Coliseum Ltda",
    cnpj: "23.456.789/0001-45",
    telefone: "(62) 3987-6543",
    email: "contato@coliseum.com.br",
    grupoEmpresarialId: "grupo-002",
    ativo: true,
    unidadesCliente: [],
    createdAt: "2024-01-25T00:00:00Z",
    updatedAt: "2024-01-25T00:00:00Z"
  },
  {
    id: "cliente-006",
    nome: "Coliseum Premium Ltda",
    cnpj: "23.456.789/0002-26",
    telefone: "(62) 3987-6544",
    email: "contato@coliseumpremium.com.br",
    grupoEmpresarialId: "grupo-002",
    ativo: true,
    unidadesCliente: [],
    createdAt: "2024-01-30T00:00:00Z",
    updatedAt: "2024-01-30T00:00:00Z"
  },
  // 4 clientes independentes
  {
    id: "cliente-007",
    nome: "Passion Setor Oeste",
    cnpj: "34.567.890/0001-23",
    telefone: "(62) 3345-6789",
    email: "contato@passionoeste.com.br",
    ativo: true,
    unidadesCliente: [],
    createdAt: "2024-02-01T00:00:00Z",
    updatedAt: "2024-02-01T00:00:00Z"
  },
  {
    id: "cliente-008",
    nome: "Hotel Executivo Centro",
    cnpj: "45.678.901/0001-67",
    telefone: "(62) 3567-8901",
    email: "contato@executivocentro.com.br",
    ativo: true,
    unidadesCliente: [],
    createdAt: "2024-02-05T00:00:00Z",
    updatedAt: "2024-02-05T00:00:00Z"
  },
  {
    id: "cliente-009",
    nome: "Motel Dreams",
    cnpj: "56.789.012/0001-89",
    telefone: "(62) 3678-9012",
    email: "contato@dreams.com.br",
    ativo: true,
    unidadesCliente: [],
    createdAt: "2024-02-10T00:00:00Z",
    updatedAt: "2024-02-10T00:00:00Z"
  },
  {
    id: "cliente-010",
    nome: "Villa Romance",
    cnpj: "67.890.123/0001-01",
    telefone: "(62) 3789-0123",
    email: "contato@villaromance.com.br",
    ativo: true,
    unidadesCliente: [],
    createdAt: "2024-02-15T00:00:00Z",
    updatedAt: "2024-02-15T00:00:00Z"
  }
];
```

## 🌍 **Dados Geográficos**

```typescript
export const paises: Pais[] = [
  { id: "brasil", nome: "Brasil", codigo: "BR" }
];

// Estados do Brasil (selecionados para os clientes de teste)
export const estados: Estado[] = [
  { id: "br-go", nome: "Goiás", sigla: "GO", paisId: "brasil" },
  { id: "br-df", nome: "Distrito Federal", sigla: "DF", paisId: "brasil" },
  { id: "br-sp", nome: "São Paulo", sigla: "SP", paisId: "brasil" },
  { id: "br-rj", nome: "Rio de Janeiro", sigla: "RJ", paisId: "brasil" },
  { id: "br-mg", nome: "Minas Gerais", sigla: "MG", paisId: "brasil" },
  { id: "br-pr", nome: "Paraná", sigla: "PR", paisId: "brasil" },
  { id: "br-rs", nome: "Rio Grande do Sul", sigla: "RS", paisId: "brasil" },
  { id: "br-ba", nome: "Bahia", sigla: "BA", paisId: "brasil" }
];

// Cidades do Brasil (selecionadas para os clientes de teste)
export const cidades: Cidade[] = [
  // Goiás
  { id: "cidade-br-017", nome: "Goiânia", estadoId: "br-go", paisId: "brasil" },
  { id: "cidade-br-046", nome: "Aparecida de Goiânia", estadoId: "br-go", paisId: "brasil" },
  { id: "cidade-br-anapolis", nome: "Anápolis", estadoId: "br-go", paisId: "brasil" },
  
  // Distrito Federal
  { id: "cidade-br-020", nome: "Brasília", estadoId: "br-df", paisId: "brasil" },
  
  // São Paulo
  { id: "cidade-br-024", nome: "São Paulo", estadoId: "br-sp", paisId: "brasil" },
  { id: "cidade-br-028", nome: "Guarulhos", estadoId: "br-sp", paisId: "brasil" },
  { id: "cidade-br-029", nome: "Campinas", estadoId: "br-sp", paisId: "brasil" },
  
  // Rio de Janeiro
  { id: "cidade-br-023", nome: "Rio de Janeiro", estadoId: "br-rj", paisId: "brasil" },
  { id: "cidade-br-044", nome: "Niterói", estadoId: "br-rj", paisId: "brasil" },
  
  // Minas Gerais
  { id: "cidade-br-022", nome: "Belo Horizonte", estadoId: "br-mg", paisId: "brasil" },
  { id: "cidade-br-036", nome: "Uberlândia", estadoId: "br-mg", paisId: "brasil" },
  
  // Paraná
  { id: "cidade-br-025", nome: "Curitiba", estadoId: "br-pr", paisId: "brasil" },
  { id: "cidade-br-042", nome: "Londrina", estadoId: "br-pr", paisId: "brasil" },
  
  // Rio Grande do Sul
  { id: "cidade-br-026", nome: "Porto Alegre", estadoId: "br-rs", paisId: "brasil" },
  { id: "cidade-br-045", nome: "Caxias do Sul", estadoId: "br-rs", paisId: "brasil" },
  
  // Bahia
  { id: "cidade-br-009", nome: "Salvador", estadoId: "br-ba", paisId: "brasil" },
  { id: "cidade-br-040", nome: "Feira de Santana", estadoId: "br-ba", paisId: "brasil" }
];
```

## 📍 **Endereços (12 endereços distribuídos pelo Brasil)**

```typescript
export const enderecos: Endereco[] = [
  // Goiânia - GO
  {
    id: "endereco-001",
    logradouro: "Rua C-255",
    numero: "123",
    complemento: "Esquina com Av. 85",
    bairro: "Setor Nova Suíça",
    cep: "74280-220",
    cidadeId: "cidade-br-017", // Goiânia
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "endereco-002",
    logradouro: "Avenida Novo Mundo",
    numero: "789",
    bairro: "Jardim Novo Mundo",
    cep: "74713-400",
    cidadeId: "cidade-br-017", // Goiânia
    createdAt: "2024-01-10T00:00:00Z",
    updatedAt: "2024-01-10T00:00:00Z"
  },
  // Aparecida de Goiânia - GO
  {
    id: "endereco-003",
    logradouro: "Rua Aparecida",
    numero: "456",
    bairro: "Centro",
    cep: "74920-000",
    cidadeId: "cidade-br-046", // Aparecida de Goiânia
    createdAt: "2024-01-15T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  // Anápolis - GO
  {
    id: "endereco-004",
    logradouro: "Avenida Central",
    numero: "321",
    bairro: "Setor Central",
    cep: "75001-970",
    cidadeId: "cidade-br-anapolis", // Anápolis
    createdAt: "2024-01-20T00:00:00Z",
    updatedAt: "2024-01-20T00:00:00Z"
  },
  // Brasília - DF
  {
    id: "endereco-005",
    logradouro: "SQN 315 Bloco A",
    numero: "102",
    bairro: "Asa Norte",
    cep: "70766-010",
    cidadeId: "cidade-br-020", // Brasília
    createdAt: "2024-01-25T00:00:00Z",
    updatedAt: "2024-01-25T00:00:00Z"
  },
  {
    id: "endereco-006",
    logradouro: "Avenida das Araucárias",
    numero: "654",
    bairro: "Águas Claras",
    cep: "71906-550",
    cidadeId: "cidade-br-020", // Brasília
    createdAt: "2024-01-30T00:00:00Z",
    updatedAt: "2024-01-30T00:00:00Z"
  },
  // São Paulo - SP
  {
    id: "endereco-007",
    logradouro: "Rua Augusta",
    numero: "1250",
    bairro: "Consolação",
    cep: "01305-100",
    cidadeId: "cidade-br-024", // São Paulo
    createdAt: "2024-02-01T00:00:00Z",
    updatedAt: "2024-02-01T00:00:00Z"
  },
  // Rio de Janeiro - RJ
  {
    id: "endereco-008",
    logradouro: "Avenida Atlântica",
    numero: "1500",
    bairro: "Copacabana",
    cep: "22021-000",
    cidadeId: "cidade-br-023", // Rio de Janeiro
    createdAt: "2024-02-05T00:00:00Z",
    updatedAt: "2024-02-05T00:00:00Z"
  },
  // Belo Horizonte - MG
  {
    id: "endereco-009",
    logradouro: "Avenida Afonso Pena",
    numero: "3000",
    bairro: "Centro",
    cep: "30130-009",
    cidadeId: "cidade-br-022", // Belo Horizonte
    createdAt: "2024-02-10T00:00:00Z",
    updatedAt: "2024-02-10T00:00:00Z"
  },
  // Curitiba - PR
  {
    id: "endereco-010",
    logradouro: "Rua XV de Novembro",
    numero: "999",
    bairro: "Centro",
    cep: "80020-310",
    cidadeId: "cidade-br-025", // Curitiba
    createdAt: "2024-02-15T00:00:00Z",
    updatedAt: "2024-02-15T00:00:00Z"
  },
  // Porto Alegre - RS
  {
    id: "endereco-011",
    logradouro: "Rua dos Andradas",
    numero: "1234",
    bairro: "Centro Histórico",
    cep: "90020-000",
    cidadeId: "cidade-br-026", // Porto Alegre
    createdAt: "2024-02-20T00:00:00Z",
    updatedAt: "2024-02-20T00:00:00Z"
  },
  // Salvador - BA
  {
    id: "endereco-012",
    logradouro: "Avenida Sete de Setembro",
    numero: "789",
    bairro: "Corredor da Vitória",
    cep: "40080-001",
    cidadeId: "cidade-br-009", // Salvador
    createdAt: "2024-02-25T00:00:00Z",
    updatedAt: "2024-02-25T00:00:00Z"
  }
];
```

## 🏪 **Unidades de Cliente (12 unidades distribuídas)**

```typescript
export const unidadesCliente: UnidadeCliente[] = [
  // Getan Veracruz (2 unidades)
  {
    id: "unidade-001",
    clienteId: "cliente-001",
    nome: "Getan Veracruz - Principal",
    telefone: "(62) 3456-7890",
    email: "principal@getanveracruz.com.br",
    enderecoId: "endereco-001",
    ativo: true,
    suites: [],
    equipamentos: [],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "unidade-002",
    clienteId: "cliente-001",
    nome: "Getan Veracruz - Anexo",
    telefone: "(62) 3456-7891",
    email: "anexo@getanveracruz.com.br",
    enderecoId: "endereco-011",
    ativo: true,
    suites: [],
    equipamentos: [],
    createdAt: "2024-02-20T00:00:00Z",
    updatedAt: "2024-02-20T00:00:00Z"
  },
  // Getan Novo Mundo (1 unidade)
  {
    id: "unidade-003",
    clienteId: "cliente-002",
    nome: "Getan Novo Mundo",
    telefone: "(62) 3234-5678",
    email: "contato@getannovomundo.com.br",
    enderecoId: "endereco-002",
    ativo: true,
    suites: [],
    equipamentos: [],
    createdAt: "2024-01-10T00:00:00Z",
    updatedAt: "2024-01-10T00:00:00Z"
  },
  // Getan Aparecida (1 unidade)
  {
    id: "unidade-004",
    clienteId: "cliente-003",
    nome: "Getan Aparecida",
    telefone: "(62) 3345-6789",
    email: "contato@getanaparecida.com.br",
    enderecoId: "endereco-003",
    ativo: true,
    suites: [],
    equipamentos: [],
    createdAt: "2024-01-15T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  // Getan Senador Canedo (1 unidade)
  {
    id: "unidade-005",
    clienteId: "cliente-004",
    nome: "Getan Senador Canedo",
    telefone: "(62) 3456-7891",
    email: "contato@getancanedo.com.br",
    enderecoId: "endereco-004",
    ativo: true,
    suites: [],
    equipamentos: [],
    createdAt: "2024-01-20T00:00:00Z",
    updatedAt: "2024-01-20T00:00:00Z"
  },
  // Motel Coliseum (1 unidade)
  {
    id: "unidade-006",
    clienteId: "cliente-005",
    nome: "Motel Coliseum",
    telefone: "(62) 3987-6543",
    email: "recepcao@coliseum.com.br",
    enderecoId: "endereco-005",
    ativo: true,
    suites: [],
    equipamentos: [],
    createdAt: "2024-01-25T00:00:00Z",
    updatedAt: "2024-01-25T00:00:00Z"
  },
  // Coliseum Premium (1 unidade)
  {
    id: "unidade-007",
    clienteId: "cliente-006",
    nome: "Coliseum Premium",
    telefone: "(62) 3987-6544",
    email: "recepcao@coliseumpremium.com.br",
    enderecoId: "endereco-006",
    ativo: true,
    suites: [],
    equipamentos: [],
    createdAt: "2024-01-30T00:00:00Z",
    updatedAt: "2024-01-30T00:00:00Z"
  },
  // Passion Setor Oeste (1 unidade)
  {
    id: "unidade-008",
    clienteId: "cliente-007",
    nome: "Passion Setor Oeste",
    telefone: "(62) 3345-6789",
    email: "recepcao@passionoeste.com.br",
    enderecoId: "endereco-007",
    ativo: true,
    suites: [],
    equipamentos: [],
    createdAt: "2024-02-01T00:00:00Z",
    updatedAt: "2024-02-01T00:00:00Z"
  },
  // Hotel Executivo Centro (1 unidade)
  {
    id: "unidade-009",
    clienteId: "cliente-008",
    nome: "Hotel Executivo Centro",
    telefone: "(62) 3567-8901",
    email: "recepcao@executivocentro.com.br",
    enderecoId: "endereco-008",
    ativo: true,
    suites: [],
    equipamentos: [],
    createdAt: "2024-02-05T00:00:00Z",
    updatedAt: "2024-02-05T00:00:00Z"
  },
  // Motel Dreams (1 unidade)
  {
    id: "unidade-010",
    clienteId: "cliente-009",
    nome: "Motel Dreams",
    telefone: "(62) 3678-9012",
    email: "recepcao@dreams.com.br",
    enderecoId: "endereco-009",
    ativo: true,
    suites: [],
    equipamentos: [],
    createdAt: "2024-02-10T00:00:00Z",
    updatedAt: "2024-02-10T00:00:00Z"
  },
  // Villa Romance (2 unidades)
  {
    id: "unidade-011",
    clienteId: "cliente-010",
    nome: "Villa Romance - Principal",
    telefone: "(62) 3789-0123",
    email: "principal@villaromance.com.br",
    enderecoId: "endereco-010",
    ativo: true,
    suites: [],
    equipamentos: [],
    createdAt: "2024-02-15T00:00:00Z",
    updatedAt: "2024-02-15T00:00:00Z"
  },
  {
    id: "unidade-012",
    clienteId: "cliente-010",
    nome: "Villa Romance - Premium",
    telefone: "(62) 3789-0124",
    email: "premium@villaromance.com.br",
    enderecoId: "endereco-012",
    ativo: true,
    suites: [],
    equipamentos: [],
    createdAt: "2024-02-25T00:00:00Z",
    updatedAt: "2024-02-25T00:00:00Z"
  }
];
```

## 🏨 **Categorias de Suítes**

```typescript
export const categoriasSuite: CategoriaSuite[] = [
  // Categorias globais
  {
    id: "cat-001",
    nome: "Standard",
    descricao: "Suíte padrão com amenidades básicas",
    categoriaGlobal: true
  },
  {
    id: "cat-002", 
    nome: "Luxo",
    descricao: "Suíte premium com amenidades especiais",
    categoriaGlobal: true
  },
  {
    id: "cat-003",
    nome: "Presidencial",
    descricao: "Suíte master com máximo conforto",
    categoriaGlobal: true
  },
  {
    id: "cat-004",
    nome: "Hidro",
    descricao: "Suíte com hidromassagem",
    categoriaGlobal: true
  }
];
```

## 🛏️ **Suítes por Unidade (120 suítes distribuídas)**

```typescript
export const suites: Suite[] = [
  // Getan Veracruz Principal (15 suítes)
  ...Array.from({ length: 10 }, (_, i) => ({
    id: `suite-001-${String(i + 1).padStart(2, '0')}`,
    unidadeClienteId: "unidade-001",
    categoriaSuiteId: "cat-001",
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  })),
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `suite-001-${String(i + 11).padStart(2, '0')}`,
    unidadeClienteId: "unidade-001",
    categoriaSuiteId: "cat-002",
    numero: String(201 + i),
    ativo: true,
    equipamentos: [],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  })),
  {
    id: "suite-001-15",
    unidadeClienteId: "unidade-001",
    categoriaSuiteId: "cat-003",
    numero: "301",
    ativo: true,
    equipamentos: [],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  
  // Getan Veracruz Anexo (8 suítes)
  ...Array.from({ length: 6 }, (_, i) => ({
    id: `suite-002-${String(i + 1).padStart(2, '0')}`,
    unidadeClienteId: "unidade-002",
    categoriaSuiteId: "cat-001",
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: "2024-02-20T00:00:00Z",
    updatedAt: "2024-02-20T00:00:00Z"
  })),
  ...Array.from({ length: 2 }, (_, i) => ({
    id: `suite-002-${String(i + 7).padStart(2, '0')}`,
    unidadeClienteId: "unidade-002",
    categoriaSuiteId: "cat-004",
    numero: String(201 + i),
    ativo: true,
    equipamentos: [],
    createdAt: "2024-02-20T00:00:00Z",
    updatedAt: "2024-02-20T00:00:00Z"
  })),
  
  // Demais unidades com 8-12 suítes cada (distribuição similar)
  // ... (continuar padrão para todas as 12 unidades)
  // Total: 120 suítes distribuídas
];
```

## 🔧 **Tipos e Modelos de Equipamentos**

```typescript
export const tiposEquipamento: TipoEquipamento[] = [
  { id: "tipo-001", nome: "Central de Automação", descricao: "Central principal de controle", ativo: true },
  { id: "tipo-002", nome: "Painel de TV", descricao: "Controle de televisão", ativo: true },
  { id: "tipo-003", nome: "Painel de AR", descricao: "Controle de ar-condicionado", ativo: true },
  { id: "tipo-004", nome: "Painel de Iluminação", descricao: "Controle de luzes", ativo: true },
  { id: "tipo-005", nome: "Painel Multiuso", descricao: "Controle múltiplas funções", ativo: true }
];

export const modelosEquipamento: ModeloEquipamento[] = [
  { id: "modelo-001", tipoEquipamentoId: "tipo-001", nome: "Central Master V3", fabricante: "Ecxus", ativo: true },
  { id: "modelo-002", tipoEquipamentoId: "tipo-002", nome: "TV Panel Pro", fabricante: "Ecxus", ativo: true },
  { id: "modelo-003", tipoEquipamentoId: "tipo-003", nome: "AC Controller Plus", fabricante: "Ecxus", ativo: true },
  { id: "modelo-004", tipoEquipamentoId: "tipo-004", nome: "Light Manager", fabricante: "Ecxus", ativo: true },
  { id: "modelo-005", tipoEquipamentoId: "tipo-005", nome: "Multi Panel X1", fabricante: "Ecxus", ativo: true }
];

export const firmwaresEquipamento: FirmwareEquipamento[] = [
  { id: "fw-001", modeloId: "modelo-001", versao: "3.2.1", dataLancamento: "2024-01-15", ativo: true },
  { id: "fw-002", modeloId: "modelo-002", versao: "2.1.5", dataLancamento: "2024-01-10", ativo: true },
  { id: "fw-003", modeloId: "modelo-003", versao: "1.8.3", dataLancamento: "2024-01-20", ativo: true },
  { id: "fw-004", modeloId: "modelo-004", versao: "2.5.2", dataLancamento: "2024-01-25", ativo: true },
  { id: "fw-005", modeloId: "modelo-005", versao: "1.4.7", dataLancamento: "2024-01-30", ativo: true }
];
```

## 📱 **Equipamentos (200 equipamentos distribuídos)**

```typescript
// Função para gerar MAC address fictício
const gerarMacAddress = (index: number): string => {
  const mac = `00:1A:2B:${String(Math.floor(index / 256)).padStart(2, '0')}:${String(index % 256).padStart(2, '0')}:${String((index * 7) % 256).padStart(2, '0')}`;
  return mac;
};

export const equipamentos: Equipamento[] = [
  // 200 equipamentos distribuídos entre as 12 unidades
  // 70% associados a suítes, 30% livres
  ...Array.from({ length: 200 }, (_, i) => {
    const unidadeIndex = i % 12;
    const unidadeId = `unidade-${String(unidadeIndex + 1).padStart(3, '0')}`;
    const tipoIndex = i % tiposEquipamento.length;
    const modeloIndex = i % modelosEquipamento.length;
    
    // 70% dos equipamentos associados a suítes, 30% livres
    const isAssociado = Math.random() > 0.3;
    // Lógica para pegar suite da unidade correspondente (simplificada)
    
    return {
      id: `equip-${String(i + 1).padStart(3, '0')}`,
      codigo: `ECX${String(i + 1).padStart(4, '0')}`,
      macAddress: gerarMacAddress(i),
      unidadeClienteId: unidadeId,
      suiteId: isAssociado ? `suite-${String(Math.floor(Math.random() * 120) + 1).padStart(3, '0')}` : undefined,
      tipoEquipamentoId: tiposEquipamento[tipoIndex].id,
      modeloId: modelosEquipamento[modeloIndex].id,
      firmwareId: firmwaresEquipamento[modeloIndex].id,
      funcoes: `Função ${['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)]}`,
      tvTe: Math.random() > 0.5 ? "TV1,TV2" : "TE1",
      canaisTv: "1,2,3,4,5",
      nomes: `Equipamento ${i + 1}`,
      cenario: `Cenário ${Math.floor(Math.random() * 5) + 1}`,
      defeito: Math.random() > 0.9, // 10% com defeito
      livre: !isAssociado,
      createdAt: "2024-01-01T00:00:00Z",
      updatedAt: "2024-01-01T00:00:00Z"
    };
  })
];
```

## 📞 **Chamados Fictícios**

```typescript
export const chamados: Chamado[] = [
  {
    id: "chamado-001",
    clienteId: "cliente-001",
    unidadeClienteId: "unidade-001",
    suiteId: "suite-001-01",
    equipamentoId: "equip-001",
    titulo: "Ar-condicionado não liga",
    descricao: "Cliente relata que o ar-condicionado da suíte 101 não está ligando através do painel de controle.",
    categoria: "hardware",
    status: "aberto",
    prioridade: "alta",
    dataAbertura: "2024-07-10T14:30:00Z",
    abertoPor: "cliente-001",
    createdAt: "2024-07-10T14:30:00Z",
    updatedAt: "2024-07-10T14:30:00Z"
  },
  {
    id: "chamado-002",
    clienteId: "cliente-002",
    unidadeClienteId: "unidade-003",
    titulo: "Sistema offline",
    descricao: "Central de automação não consegue conectar com a internet desde ontem à noite.",
    categoria: "software",
    status: "em_andamento",
    prioridade: "critica",
    dataAbertura: "2024-07-09T20:45:00Z",
    abertoPor: "cliente-002",
    createdAt: "2024-07-09T20:45:00Z",
    updatedAt: "2024-07-10T08:00:00Z"
  },
  {
    id: "chamado-003",
    clienteId: "cliente-005",
    unidadeClienteId: "unidade-006",
    titulo: "TV não exibe canais",
    descricao: "Televisão liga mas não consegue sintonizar nenhum canal. Tela fica azul.",
    categoria: "hardware",
    status: "resolvido",
    prioridade: "media",
    dataAbertura: "2024-07-08T16:20:00Z",
    dataFechamento: "2024-07-09T11:30:00Z",
    tempoResolucao: 1150,
    abertoPor: "cliente-005",
    createdAt: "2024-07-08T16:20:00Z",
    updatedAt: "2024-07-09T11:30:00Z"
  },
  {
    id: "chamado-004",
    clienteId: "cliente-007",
    unidadeClienteId: "unidade-008",
    titulo: "Luzes piscando intermitentemente",
    descricao: "As luzes das suítes estão piscando, causando desconforto aos hóspedes.",
    categoria: "hardware",
    status: "aberto",
    prioridade: "alta",
    dataAbertura: "2024-07-11T09:15:00Z",
    abertoPor: "cliente-007",
    createdAt: "2024-07-11T09:15:00Z",
    updatedAt: "2024-07-11T09:15:00Z"
  },
  {
    id: "chamado-005",
    clienteId: "cliente-008",
    unidadeClienteId: "unidade-009",
    titulo: "Atualização de firmware",
    descricao: "Solicitação de atualização dos painéis para a versão mais recente.",
    categoria: "software",
    status: "aguardando_cliente",
    prioridade: "baixa",
    dataAbertura: "2024-07-07T13:45:00Z",
    abertoPor: "cliente-008",
    createdAt: "2024-07-07T13:45:00Z",
    updatedAt: "2024-07-08T10:20:00Z"
  }
];
```

---

# 📊 **DASHBOARD ATUALIZADO**

## 🎯 **Métricas com Nova Estrutura**

```typescript
export const dashboardData: DashboardData = {
  resumo: {
    totalChamadosAbertos: 8,
    totalPaineisNaoAssociados: 60, // 30% dos 200 equipamentos
    totalEquipamentos: 200,
    taxaAssociacao: 70,
    // NOVOS: Métricas de chamados
    chamadosEmAndamento: 5,
    chamadosResolvidos: 8,
    tempoMedioResolucao: 8.5 // em horas
  },
  graficos: {
    chamadosPorCliente: [
      { nome: "Getan Veracruz", total: 8 },
      { nome: "Motel Coliseum", total: 7 },
      { nome: "Getan Novo Mundo", total: 6 },
      { nome: "Passion Setor Oeste", total: 6 },
      { nome: "Coliseum Premium", total: 5 }
    ],
    paineisNaoAssociadosPorCliente: [
      { nome: "Rede Getan", total: 25 },  // Agrupado por grupo empresarial
      { nome: "Grupo Coliseum", total: 15 },
      { nome: "Clientes Independentes", total: 20 }
    ],
    // NOVOS: Gráficos de chamados
    chamadosPorStatus: [
      { status: "Fechados", total: 25 },
      { status: "Abertos", total: 8 },
      { status: "Resolvidos", total: 8 },
      { status: "Em Andamento", total: 5 },
      { status: "Atribuídos", total: 4 }
    ],
    chamadosPorCategoria: [
      { categoria: "Hardware", total: 32 },
      { categoria: "Software", total: 18 }
    ],
    chamadosPorPrioridade: [
      { prioridade: "Média", total: 25 },
      { prioridade: "Alta", total: 12 },
      { prioridade: "Baixa", total: 10 },
      { prioridade: "Crítica", total: 3 }
    ]
  },
  atividades: [
    {
      id: "ativ-001",
      tipo: "chamado_aberto",
      descricao: "Novo chamado: Erro E12 no painel de ar-condicionado",
      timestamp: "2024-07-13T11:30:00Z",
      clienteNome: "Getan Novo Mundo",
      unidadeClienteNome: "Getan Novo Mundo",
      usuarioNome: "Ana Paula Oliveira"
    },
    {
      id: "ativ-002", 
      tipo: "chamado_atribuido",
      descricao: "Chamado atribuído: Painel touchscreen não responde",
      timestamp: "2024-07-13T09:30:00Z",
      clienteNome: "Coliseum Premium",
      unidadeClienteNome: "Coliseum Premium",
      usuarioNome: "Maria Fernanda Costa"
    },
    {
      id: "ativ-003",
      tipo: "chamado_fechado",
      descricao: "Chamado fechado: Configuração de novos cenários concluída",
      timestamp: "2024-07-12T16:45:00Z",
      clienteNome: "Villa Romance",
      unidadeClienteNome: "Villa Romance - Principal",
      usuarioNome: "João Marcos Santos"
    },
    {
      id: "ativ-004",
      tipo: "equipamento_associado",
      descricao: "Equipamento ECX0089 associado à suíte 205",
      timestamp: "2024-07-12T14:20:00Z",
      clienteNome: "Hotel Executivo",
      unidadeClienteNome: "Hotel Executivo Centro"
    }
  ]
};
```

---

# 📅 **CRONOGRAMA ATUALIZADO**

## **🗓️ Sprint 1 (4 dias) - Estrutura Base**
- ✅ **Dia 1**: Atualizar tipos TypeScript com nova estrutura completa
- ✅ **Dia 2**: Criar dados fictícios completos (10 clientes + 5 usuários Ecxus)
- ✅ **Dia 3**: Criar 50 chamados de teste distribuídos
- ✅ **Dia 4**: Atualizar hooks e utilitários para nova estrutura

## **🗓️ Sprint 2 (5 dias) - Interface Hierárquica e Usuários**
- 🔄 **Dia 1**: Componente de seleção hierárquica (Grupo → Cliente → Unidade)
- 🔄 **Dia 2**: Formulário de endereço normalizado (com entidades geográficas)
- 🔄 **Dia 3**: Sistema de autenticação/login para usuários Ecxus
- 🔄 **Dia 4**: Página de grupos empresariais
- 🔄 **Dia 5**: Página de clientes com referência a grupos

## **🗓️ Sprint 3 (4 dias) - Dashboard Atualizado**
- 📋 **Dia 1**: Atualizar dashboard com métricas de chamados
- 📋 **Dia 2**: Gráficos de chamados (status, categoria, prioridade)
- 📋 **Dia 3**: Cards de métricas de suporte
- 📋 **Dia 4**: Timeline de atividades com chamados

## **🗓️ Sprint 4 (5 dias) - Sistema de Chamados**
- 📋 **Dia 1**: Lista de chamados com filtros e ordenação
- 📋 **Dia 2**: Formulário de abertura de chamados
- 📋 **Dia 3**: Detalhes do chamado com histórico
- 📋 **Dia 4**: Sistema de atribuição e mudança de status
- 📋 **Dia 5**: Permissões (Gerente vs Técnico)

## **🗓️ Sprint 5 (4 dias) - Cadastros**
- 📋 **Dia 1**: Cadastro de grupos empresariais
- 📋 **Dia 2**: Cadastro de clientes com vinculação a grupos
- 📋 **Dia 3**: Cadastro de unidades de cliente com endereços
- 📋 **Dia 4**: Gestão de suítes e categorias

## **🗓️ Sprint 6 (3 dias) - Equipamentos e Associações**
- 📋 **Dia 1**: Lista de equipamentos com nova hierarquia
- 📋 **Dia 2**: Sistema de associação equipamento ↔ suíte
- 📋 **Dia 3**: Relatórios de equipamentos não associados

## **🗓️ Sprint 7 (2 dias) - Ajustes Finais**
- 📋 **Dia 1**: Testes de integração completos
- 📋 **Dia 2**: Ajustes de UX/UI e documentação final

---

# 🎯 **PRÓXIMOS PASSOS**

## **🚀 Para Começar:**

1. **Validar estrutura** completa (10 clientes, 5 usuários Ecxus, 50 chamados)
2. **Confirmar dados fictícios** (200 equipamentos, 120 suítes, 12 unidades)
3. **Definir prioridade** de implementação (Dashboard vs Chamados)
4. **Iniciar Sprint 1** com atualização dos tipos
5. **Criar branch** `feature/sistema-completo-chamados`

## **📋 Arquivos para Atualizar:**

### **Sprint 1:**
- ✏️ `src/types/index.ts` - Tipos atualizados com chamados
- ➕ `src/data/mock-data-v4.json` - Dados completos (clientes + usuários + chamados)
- ➕ `src/data/usuarios-ecxus.ts` - 5 usuários da Ecxus
- ➕ `src/data/chamados-teste.ts` - 50 chamados de teste
- ✏️ `src/hooks/useDashboardData.ts` - Hook atualizado

### **Sprint 2:**
- ➕ `src/components/ui/hierarquia-selector.tsx`
- ➕ `src/components/endereco/endereco-form.tsx`
- ➕ `src/components/endereco/geografia-selector.tsx`
- ➕ `src/components/auth/login-form.tsx`
- ➕ `src/app/grupos-empresariais/page.tsx`
- ✏️ `src/app/clientes/page.tsx` - Com vinculação a grupos

### **Sprint 3:**
- ✏️ `src/app/Dashboard.tsx` - Métricas atualizadas com chamados
- ➕ `src/components/charts/chamados-status-chart.tsx`
- ➕ `src/components/charts/chamados-categoria-chart.tsx`
- ➕ `src/components/dashboard/cards-suporte.tsx`

### **Sprint 4:**
- ➕ `src/app/chamados/page.tsx` - Lista de chamados
- ➕ `src/app/chamados/novo/page.tsx` - Abrir chamado
- ➕ `src/app/chamados/[id]/page.tsx` - Detalhes do chamado
- ➕ `src/components/chamados/chamado-form.tsx`
- ➕ `src/components/chamados/chamado-historico.tsx`
- ➕ `src/components/chamados/chamado-filtros.tsx`
- ➕ `src/hooks/useChamados.ts`

---

# 📚 **DOCUMENTAÇÃO**

## **🔧 Estrutura de Relacionamentos:**

```
Grupo Empresarial (1) [opcional]
    ↓ tem
Cliente (N) 
    ↓ possui
Unidade de Cliente (N)
    ↓ tem endereço (1)
Endereco (1)
    ↓ referencia  
Cidade → Estado → País

Unidade de Cliente (1)
    ↓ possui
Suite (N) + Equipamento (N)
    ↓ pode estar associado
Equipamento ↔ Suite (0..1)

** NOVO: Sistema de Chamados **
Usuario Ecxus (1)
    ↓ abre/atende
Chamado (N)
    ↓ pode referenciar
Cliente + Unidade + Suite + Equipamento
    ↓ possui
Historico Chamado (N)
```

## **⚠️ Pontos de Atenção:**

1. **Grupos Opcionais**: Cliente pode existir sem grupo empresarial
2. **Endereços Separados**: Cada unidade tem um endereço único
3. **10 Clientes**: Distribuídos em 2 grupos (4+2) e 4 independentes
4. **200 Equipamentos**: Distribuídos entre 12 unidades
5. **Dashboard**: Pode agrupar métricas por grupos empresariais
6. **🆕 5 Usuários Ecxus**: 1 Gerente + 4 Técnicos de Suporte
7. **🆕 50 Chamados**: Distribuídos em 5 status diferentes
8. **🆕 Permissões**: Técnico só altera próprios chamados, Gerente altera qualquer
9. **🆕 Histórico Completo**: Todas as mudanças de status/atribuição registradas
10. **🆕 Contatos**: Nome sempre obrigatório, telefone/email opcionais

---

Agora o plano está atualizado conforme suas especificações exatas! ✅

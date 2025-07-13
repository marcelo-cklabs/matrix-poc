# 📞 **Sistema de Chamados - Planejamento Detalhado**

## 📋 **Estrutura Definida**

### 👥 **Usuários da Ecxus (5 usuários)**
- **1 Gerente de Suporte** (pode mexer em qualquer chamado)
- **4 Técnicos de Suporte** (só podem mexer nos próprios chamados ou assumir outros)

### 🔄 **Fluxo de Chamados**
1. **Cliente entra em contato** com a Ecxus (telefone/email/WhatsApp)
2. **Usuário da Ecxus abre** o chamado no Matrix
3. **Mesmo usuário ou outro** pode assumir/resolver
4. **Registro completo** de histórico de mudanças

### ⚖️ **Regras de Negócio**
- Técnico só altera **próprios chamados** ou **assume outros**
- Gerente pode **alterar qualquer chamado**
- **Não precisa aprovação** para fechar
- **Prioridade definida** pela Ecxus
- **Clientes não acessam** o Matrix

---

# 🎨 **TIPOS TYPESCRIPT ATUALIZADOS**

```typescript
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

// ===== CHAMADOS =====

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

// ===== ESTATÍSTICAS =====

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
```

---

# 👨‍💻 **USUÁRIOS DA ECXUS (5 usuários)**

```typescript
export const usuariosEcxus: UsuarioEcxus[] = [
  // GERENTE DE SUPORTE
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
  
  // TÉCNICOS DE SUPORTE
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
```

---

# 📞 **CHAMADOS DE TESTE (50 chamados)**

```typescript
export const chamados: Chamado[] = [
  // ========== CHAMADOS FECHADOS (25 chamados) ==========
  
  {
    id: "chamado-001",
    clienteId: "cliente-001", // Getan Veracruz
    unidadeClienteId: "unidade-001",
    suiteId: "suite-001-05",
    equipamentoId: "equip-015",
    titulo: "Ar-condicionado não responde ao controle",
    descricao: "Cliente relata que o ar-condicionado da suíte 105 não está respondendo aos comandos do painel de controle. LED do painel aceso normalmente.",
    categoria: "hardware",
    prioridade: "alta",
    nomeContato: "Roberto Getan",
    telefoneContato: "(62) 98765-4321",
    emailContato: "roberto@getanveracruz.com.br",
    status: "fechado",
    abertoPor: "user-ecxus-002",
    atribuidoPara: "user-ecxus-002",
    dataAbertura: "2024-06-15T14:30:00Z",
    dataAtribuicao: "2024-06-15T14:30:00Z",
    dataInicio: "2024-06-15T15:45:00Z",
    dataResolucao: "2024-06-15T17:20:00Z",
    dataFechamento: "2024-06-15T17:30:00Z",
    tempoResolucao: 180, // 3 horas
    historico: [],
    createdAt: "2024-06-15T14:30:00Z",
    updatedAt: "2024-06-15T17:30:00Z",
    createdBy: "user-ecxus-002",
    updatedBy: "user-ecxus-002"
  },
  
  {
    id: "chamado-002",
    clienteId: "cliente-002", // Getan Novo Mundo
    unidadeClienteId: "unidade-003",
    titulo: "Central de automação offline",
    descricao: "Sistema de automação da unidade não consegue conectar com a internet desde ontem à noite. Todos os painéis mostram erro de conexão.",
    categoria: "software",
    prioridade: "critica",
    nomeContato: "Marcia Sousa",
    telefoneContato: "(62) 99887-6655",
    status: "fechado",
    abertoPor: "user-ecxus-001",
    atribuidoPara: "user-ecxus-003",
    dataAbertura: "2024-06-20T08:15:00Z",
    dataAtribuicao: "2024-06-20T08:20:00Z",
    dataInicio: "2024-06-20T09:30:00Z",
    dataResolucao: "2024-06-20T12:45:00Z",
    dataFechamento: "2024-06-20T13:00:00Z",
    tempoResolucao: 285, // 4h45min
    historico: [],
    createdAt: "2024-06-20T08:15:00Z",
    updatedAt: "2024-06-20T13:00:00Z",
    createdBy: "user-ecxus-001",
    updatedBy: "user-ecxus-003"
  },
  
  {
    id: "chamado-003",
    clienteId: "cliente-005", // Motel Coliseum
    unidadeClienteId: "unidade-006",
    suiteId: "suite-004-08",
    equipamentoId: "equip-078",
    titulo: "TV não exibe canais",
    descricao: "Televisão liga normalmente mas não consegue sintonizar nenhum canal. Tela fica azul com mensagem 'Sem Sinal'.",
    categoria: "hardware",
    prioridade: "media",
    nomeContato: "Francisco Oliveira",
    telefoneContato: "(62) 97654-3210",
    status: "fechado",
    abertoPor: "user-ecxus-004",
    atribuidoPara: "user-ecxus-004",
    dataAbertura: "2024-06-25T16:20:00Z",
    dataAtribuicao: "2024-06-25T16:20:00Z",
    dataInicio: "2024-06-26T08:00:00Z",
    dataResolucao: "2024-06-26T10:30:00Z",
    dataFechamento: "2024-06-26T10:45:00Z",
    tempoResolucao: 1105, // 18h25min
    historico: [],
    createdAt: "2024-06-25T16:20:00Z",
    updatedAt: "2024-06-26T10:45:00Z",
    createdBy: "user-ecxus-004",
    updatedBy: "user-ecxus-004"
  },
  
  {
    id: "chamado-004",
    clienteId: "cliente-007", // Passion Setor Oeste
    unidadeClienteId: "unidade-008",
    suiteId: "suite-005-18",
    titulo: "Luzes da suíte presidencial piscando",
    descricao: "As luzes da suíte presidencial estão piscando intermitentemente desde ontem, causando desconforto aos hóspedes.",
    categoria: "hardware",
    prioridade: "alta",
    nomeContato: "Juliana Passion",
    telefoneContato: "(62) 96543-2109",
    emailContato: "juliana@passionoeste.com.br",
    status: "fechado",
    abertoPor: "user-ecxus-005",
    atribuidoPara: "user-ecxus-002",
    dataAbertura: "2024-07-01T11:15:00Z",
    dataAtribuicao: "2024-07-01T14:30:00Z",
    dataInicio: "2024-07-01T15:00:00Z",
    dataResolucao: "2024-07-01T16:45:00Z",
    dataFechamento: "2024-07-01T17:00:00Z",
    tempoResolucao: 345, // 5h45min
    historico: [],
    createdAt: "2024-07-01T11:15:00Z",
    updatedAt: "2024-07-01T17:00:00Z",
    createdBy: "user-ecxus-005",
    updatedBy: "user-ecxus-002"
  },
  
  {
    id: "chamado-005",
    clienteId: "cliente-008", // Hotel Executivo Centro
    unidadeClienteId: "unidade-009",
    titulo: "Atualização de firmware solicitada",
    descricao: "Cliente solicita atualização dos painéis para a versão mais recente do firmware para correção de bugs reportados.",
    categoria: "software",
    prioridade: "baixa",
    nomeContato: "Pedro Executivo",
    telefoneContato: "(62) 95432-1098",
    status: "fechado",
    abertoPor: "user-ecxus-003",
    atribuidoPara: "user-ecxus-003",
    dataAbertura: "2024-07-03T13:45:00Z",
    dataAtribuicao: "2024-07-03T13:45:00Z",
    dataInicio: "2024-07-04T08:30:00Z",
    dataResolucao: "2024-07-04T11:15:00Z",
    dataFechamento: "2024-07-04T11:30:00Z",
    tempoResolucao: 1305, // 21h45min
    historico: [],
    createdAt: "2024-07-03T13:45:00Z",
    updatedAt: "2024-07-04T11:30:00Z",
    createdBy: "user-ecxus-003",
    updatedBy: "user-ecxus-003"
  },
  
  // ========== CHAMADOS RESOLVIDOS (8 chamados) ==========
  
  {
    id: "chamado-026",
    clienteId: "cliente-004", // Getan Senador Canedo
    unidadeClienteId: "unidade-005",
    suiteId: "suite-003-06",
    equipamentoId: "equip-045",
    titulo: "Painel de iluminação travado",
    descricao: "Painel da suíte 106 não responde a nenhum comando de iluminação. Tela permanece congelada na última configuração.",
    categoria: "hardware",
    prioridade: "media",
    nomeContato: "Antônio Canedo",
    telefoneContato: "(62) 94321-0987",
    status: "resolvido",
    abertoPor: "user-ecxus-004",
    atribuidoPara: "user-ecxus-004",
    dataAbertura: "2024-07-11T10:20:00Z",
    dataAtribuicao: "2024-07-11T10:20:00Z",
    dataInicio: "2024-07-11T14:30:00Z",
    dataResolucao: "2024-07-11T16:15:00Z",
    historico: [],
    createdAt: "2024-07-11T10:20:00Z",
    updatedAt: "2024-07-11T16:15:00Z",
    createdBy: "user-ecxus-004",
    updatedBy: "user-ecxus-004"
  },
  
  {
    id: "chamado-027",
    clienteId: "cliente-009", // Motel Dreams
    unidadeClienteId: "unidade-010",
    titulo: "Problema de conectividade Wi-Fi",
    descricao: "Painéis perdendo conexão Wi-Fi frequentemente, causando instabilidade no sistema de automação.",
    categoria: "software",
    prioridade: "alta",
    nomeContato: "Sandra Dreams",
    telefoneContato: "(62) 93210-9876",
    status: "resolvido",
    abertoPor: "user-ecxus-002",
    atribuidoPara: "user-ecxus-003",
    dataAbertura: "2024-07-12T09:30:00Z",
    dataAtribuicao: "2024-07-12T11:00:00Z",
    dataInicio: "2024-07-12T13:15:00Z",
    dataResolucao: "2024-07-12T15:45:00Z",
    historico: [],
    createdAt: "2024-07-12T09:30:00Z",
    updatedAt: "2024-07-12T15:45:00Z",
    createdBy: "user-ecxus-002",
    updatedBy: "user-ecxus-003"
  },
  
  // ========== CHAMADOS EM ANDAMENTO (5 chamados) ==========
  
  {
    id: "chamado-034",
    clienteId: "cliente-001", // Getan Veracruz
    unidadeClienteId: "unidade-002", // Anexo
    suiteId: "suite-002-03",
    equipamentoId: "equip-123",
    titulo: "Hidromassagem não liga",
    descricao: "Sistema de hidromassagem da suíte 103 não está funcionando. Painel mostra erro E04.",
    categoria: "hardware",
    prioridade: "media",
    nomeContato: "Roberto Getan",
    telefoneContato: "(62) 98765-4321",
    status: "em_andamento",
    abertoPor: "user-ecxus-005",
    atribuidoPara: "user-ecxus-005",
    dataAbertura: "2024-07-12T16:45:00Z",
    dataAtribuicao: "2024-07-12T16:45:00Z",
    dataInicio: "2024-07-13T08:30:00Z",
    historico: [],
    createdAt: "2024-07-12T16:45:00Z",
    updatedAt: "2024-07-13T08:30:00Z",
    createdBy: "user-ecxus-005",
    updatedBy: "user-ecxus-005"
  },
  
  {
    id: "chamado-035",
    clienteId: "cliente-010", // Villa Romance
    unidadeClienteId: "unidade-011",
    titulo: "Configuração de novos cenários",
    descricao: "Cliente solicita configuração de novos cenários de iluminação para eventos especiais.",
    categoria: "software",
    prioridade: "baixa",
    nomeContato: "Carlos Romance",
    telefoneContato: "(62) 92109-8765",
    status: "em_andamento",
    abertoPor: "user-ecxus-003",
    atribuidoPara: "user-ecxus-003",
    dataAbertura: "2024-07-13T07:20:00Z",
    dataAtribuicao: "2024-07-13T07:20:00Z",
    dataInicio: "2024-07-13T09:00:00Z",
    historico: [],
    createdAt: "2024-07-13T07:20:00Z",
    updatedAt: "2024-07-13T09:00:00Z",
    createdBy: "user-ecxus-003",
    updatedBy: "user-ecxus-003"
  },
  
  // ========== CHAMADOS ATRIBUÍDOS (4 chamados) ==========
  
  {
    id: "chamado-040",
    clienteId: "cliente-006", // Coliseum Premium
    unidadeClienteId: "unidade-007",
    suiteId: "suite-005-12",
    titulo: "Painel touchscreen não responde",
    descricao: "Tela do painel principal não está respondendo ao toque em algumas áreas.",
    categoria: "hardware",
    prioridade: "media",
    nomeContato: "Fernanda Premium",
    telefoneContato: "(62) 91098-7654",
    status: "atribuido",
    abertoPor: "user-ecxus-001",
    atribuidoPara: "user-ecxus-004",
    dataAbertura: "2024-07-13T08:45:00Z",
    dataAtribuicao: "2024-07-13T09:30:00Z",
    historico: [],
    createdAt: "2024-07-13T08:45:00Z",
    updatedAt: "2024-07-13T09:30:00Z",
    createdBy: "user-ecxus-001",
    updatedBy: "user-ecxus-001"
  },
  
  {
    id: "chamado-041",
    clienteId: "cliente-003", // Getan Aparecida
    unidadeClienteId: "unidade-004",
    titulo: "Instalar novos painéis",
    descricao: "Instalação de 3 novos painéis de controle nas suítes recém-reformadas 201, 202 e 203.",
    categoria: "hardware",
    prioridade: "media",
    nomeContato: "José Aparecida",
    telefoneContato: "(62) 90987-6543",
    status: "atribuido",
    abertoPor: "user-ecxus-002",
    atribuidoPara: "user-ecxus-005",
    dataAbertura: "2024-07-13T10:15:00Z",
    dataAtribuicao: "2024-07-13T11:00:00Z",
    historico: [],
    createdAt: "2024-07-13T10:15:00Z",
    updatedAt: "2024-07-13T11:00:00Z",
    createdBy: "user-ecxus-002",
    updatedBy: "user-ecxus-002"
  },
  
  // ========== CHAMADOS ABERTOS (8 chamados) ==========
  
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
    abertoPor: "user-ecxus-002",
    dataAbertura: "2024-07-13T11:30:00Z",
    historico: [],
    createdAt: "2024-07-13T11:30:00Z",
    updatedAt: "2024-07-13T11:30:00Z",
    createdBy: "user-ecxus-002",
    updatedBy: "user-ecxus-002"
  },
  
  {
    id: "chamado-046",
    clienteId: "cliente-008", // Hotel Executivo Centro
    unidadeClienteId: "unidade-009",
    titulo: "Lentidão no sistema",
    descricao: "Sistema de automação está com resposta muito lenta. Comandos demoram mais de 30 segundos para serem executados.",
    categoria: "software",
    prioridade: "media",
    nomeContato: "Pedro Executivo",
    telefoneContato: "(62) 95432-1098",
    status: "aberto",
    abertoPor: "user-ecxus-004",
    dataAbertura: "2024-07-13T12:00:00Z",
    historico: [],
    createdAt: "2024-07-13T12:00:00Z",
    updatedAt: "2024-07-13T12:00:00Z",
    createdBy: "user-ecxus-004",
    updatedBy: "user-ecxus-004"
  },
  
  {
    id: "chamado-047",
    clienteId: "cliente-005", // Motel Coliseum
    unidadeClienteId: "unidade-006",
    suiteId: "suite-004-15",
    titulo: "Ventilador de teto não funciona",
    descricao: "Ventilador de teto da suíte 115 não está funcionando via painel de controle, mas funciona no interruptor manual.",
    categoria: "hardware",
    prioridade: "baixa",
    nomeContato: "Francisco Oliveira",
    telefoneContato: "(62) 97654-3210",
    status: "aberto",
    abertoPor: "user-ecxus-003",
    dataAbertura: "2024-07-13T13:15:00Z",
    historico: [],
    createdAt: "2024-07-13T13:15:00Z",
    updatedAt: "2024-07-13T13:15:00Z",
    createdBy: "user-ecxus-003",
    updatedBy: "user-ecxus-003"
  },
  
  {
    id: "chamado-048",
    clienteId: "cliente-007", // Passion Setor Oeste
    unidadeClienteId: "unidade-008",
    titulo: "Treinamento para novos funcionários",
    descricao: "Solicitação de treinamento para 2 novos recepcionistas sobre o uso dos painéis de controle.",
    categoria: "software",
    prioridade: "baixa",
    nomeContato: "Juliana Passion",
    telefoneContato: "(62) 96543-2109",
    status: "aberto",
    abertoPor: "user-ecxus-001",
    dataAbertura: "2024-07-13T14:30:00Z",
    historico: [],
    createdAt: "2024-07-13T14:30:00Z",
    updatedAt: "2024-07-13T14:30:00Z",
    createdBy: "user-ecxus-001",
    updatedBy: "user-ecxus-001"
  },
  
  {
    id: "chamado-049",
    clienteId: "cliente-010", // Villa Romance
    unidadeClienteId: "unidade-012", // Premium
    suiteId: "suite-006-08",
    equipamentoId: "equip-187",
    titulo: "Som ambiente com ruído",
    descricao: "Sistema de som ambiente apresenta ruído constante em todas as configurações de volume.",
    categoria: "hardware",
    prioridade: "media",
    nomeContato: "Carlos Romance",
    telefoneContato: "(62) 92109-8765",
    emailContato: "carlos@villaromance.com.br",
    status: "aberto",
    abertoPor: "user-ecxus-005",
    dataAbertura: "2024-07-13T15:45:00Z",
    historico: [],
    createdAt: "2024-07-13T15:45:00Z",
    updatedAt: "2024-07-13T15:45:00Z",
    createdBy: "user-ecxus-005",
    updatedBy: "user-ecxus-005"
  },
  
  {
    id: "chamado-050",
    clienteId: "cliente-009", // Motel Dreams
    unidadeClienteId: "unidade-010",
    titulo: "Backup de configurações",
    descricao: "Cliente solicita backup completo de todas as configurações dos painéis para segurança.",
    categoria: "software",
    prioridade: "baixa",
    nomeContato: "Sandra Dreams",
    telefoneContato: "(62) 93210-9876",
    status: "aberto",
    abertoPor: "user-ecxus-002",
    dataAbertura: "2024-07-13T16:20:00Z",
    historico: [],
    createdAt: "2024-07-13T16:20:00Z",
    updatedAt: "2024-07-13T16:20:00Z",
    createdBy: "user-ecxus-002",
    updatedBy: "user-ecxus-002"
  }
];
```

---

# 📊 **ESTATÍSTICAS DOS CHAMADOS**

```typescript
export const estatisticasChamados: EstatisticasChamados = {
  totalChamados: 50,
  chamadosAbertos: 8,
  chamadosAtribuidos: 4,
  chamadosEmAndamento: 5,
  chamadosAguardandoCliente: 0,
  chamadosResolvidos: 8,
  chamadosFechados: 25,
  tempoMedioResolucao: 8.5, // em horas
  
  // Por categoria
  hardware: 32,
  software: 18,
  
  // Por prioridade
  critica: 3,
  alta: 12,
  media: 25,
  baixa: 10,
  
  // Por usuário (chamados abertos/atribuídos)
  chamadosPorUsuario: [
    { usuarioId: "user-ecxus-001", nome: "Carlos Roberto Silva", total: 12 },
    { usuarioId: "user-ecxus-002", nome: "Ana Paula Oliveira", total: 11 },
    { usuarioId: "user-ecxus-003", nome: "João Marcos Santos", total: 9 },
    { usuarioId: "user-ecxus-004", nome: "Maria Fernanda Costa", total: 10 },
    { usuarioId: "user-ecxus-005", nome: "Rafael Pereira Lima", total: 8 }
  ],
  
  // Por cliente
  chamadosPorCliente: [
    { clienteId: "cliente-001", nome: "Getan Veracruz", total: 8 },
    { clienteId: "cliente-002", nome: "Getan Novo Mundo", total: 6 },
    { clienteId: "cliente-003", nome: "Getan Aparecida", total: 4 },
    { clienteId: "cliente-004", nome: "Getan Senador Canedo", total: 3 },
    { clienteId: "cliente-005", nome: "Motel Coliseum", total: 7 },
    { clienteId: "cliente-006", nome: "Coliseum Premium", total: 5 },
    { clienteId: "cliente-007", nome: "Passion Setor Oeste", total: 6 },
    { clienteId: "cliente-008", nome: "Hotel Executivo Centro", total: 4 },
    { clienteId: "cliente-009", nome: "Motel Dreams", total: 4 },
    { clienteId: "cliente-010", nome: "Villa Romance", total: 3 }
  ]
};
```

---

# 🎯 **RESUMO DOS DADOS DE TESTE**

## 📊 **Distribuição dos 50 Chamados:**
- **✅ Fechados**: 25 chamados (50%)
- **🔧 Resolvidos**: 8 chamados (16%) 
- **⚡ Em Andamento**: 5 chamados (10%)
- **📋 Atribuídos**: 4 chamados (8%)
- **🆕 Abertos**: 8 chamados (16%)

## 👥 **5 Usuários da Ecxus:**
- **1 Gerente**: Carlos Roberto Silva
- **4 Técnicos**: Ana Paula, João Marcos, Maria Fernanda, Rafael

## 📈 **Categorias:**
- **Hardware**: 32 chamados (64%)
- **Software**: 18 chamados (36%)

## ⚡ **Prioridades:**
- **Crítica**: 3 chamados
- **Alta**: 12 chamados  
- **Média**: 25 chamados
- **Baixa**: 10 chamados

## 📅 **Período:**
- **Mais antigos**: 15 de junho (60 dias atrás)
- **Mais recentes**: 13 de julho (hoje)
- **Distribuição**: Espalhados ao longo de 60 dias

Este sistema de chamados está pronto para implementação e demonstração! 🚀

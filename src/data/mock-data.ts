import { 
  GrupoEmpresarial, 
  Cliente, 
  Endereco, 
  Local, // ✅ ATUALIZADO: era Suite, agora é Local
  TipoLocal, // ✅ NOVO: interface para tipos de local
  CategoriaSuite,
  TipoEquipamento,
  ModeloEquipamento,
  FirmwareEquipamento,
  Equipamento,
  UsuarioEcxus,
  Chamado,
  HistoricoChamado,
  DashboardData,
  AtividadeRecente
} from '../types'

// Re-exportar dados geográficos
export { paises, estados, cidades } from './geografia'
export { enderecos } from './enderecos'
export { gruposEmpresariais } from './grupos-empresariais'
export { usuariosEcxus } from './usuarios-ecxus'

// ===== TIPOS DE LOCAL (NOVA SEÇÃO) =====
export const tiposLocal: TipoLocal[] = [
  {
    id: 'tipo-local-001',
    nome: 'Suite',
    descricao: 'Suíte de hóspedes com equipamentos de automação',
    ativo: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'tipo-local-002',
    nome: 'Recepção',
    descricao: 'Área de recepção e atendimento ao cliente',
    ativo: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'tipo-local-003',
    nome: 'Lavanderia',
    descricao: 'Área de lavanderia e serviços de limpeza',
    ativo: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'tipo-local-004',
    nome: 'Cozinha',
    descricao: 'Área de cozinha e preparo de alimentos',
    ativo: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
]

// ===== CLIENTES (ESTRUTURA ATUALIZADA) =====
// Exportado em clientes.ts
const clientesMockData: Cliente[] = [
  // 4 clientes do Grupo Getan
  {
    id: 'cliente-001',
    nome: 'Getan Veracruz Ltda',
    cnpj: '12.345.678/0001-90',
    telefone: '(62) 3456-7890',
    email: 'contato@getanveracruz.com.br',
    enderecoId: 'endereco-001',
    grupoEmpresarialId: 'grupo-001',
    ativo: true,
    locais: [], // ✅ ATUALIZADO: era suites, agora é locais
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'cliente-002',
    nome: 'Getan Novo Mundo Ltda',
    cnpj: '12.345.678/0002-71',
    telefone: '(62) 3234-5678',
    email: 'contato@getannovomundo.com.br',
    enderecoId: 'endereco-002',
    grupoEmpresarialId: 'grupo-001',
    ativo: true,
    locais: [], // ✅ ATUALIZADO: era suites, agora é locais
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z'
  },
  {
    id: 'cliente-003',
    nome: 'Getan Aparecida Ltda',
    cnpj: '12.345.678/0003-52',
    telefone: '(62) 3345-6789',
    email: 'contato@getanaparecida.com.br',
    enderecoId: 'endereco-003',
    grupoEmpresarialId: 'grupo-001',
    ativo: true,
    locais: [], // ✅ ATUALIZADO: era suites, agora é locais
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: 'cliente-004',
    nome: 'Getan Senador Canedo Ltda',
    cnpj: '12.345.678/0004-33',
    telefone: '(62) 3456-7891',
    email: 'contato@getancanedo.com.br',
    enderecoId: 'endereco-004',
    grupoEmpresarialId: 'grupo-001',
    ativo: true,
    locais: [], // ✅ ATUALIZADO: era suites, agora é locais
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z'
  },
  // 2 clientes do Grupo Coliseum
  {
    id: 'cliente-005',
    nome: 'Motel Coliseum Ltda',
    cnpj: '23.456.789/0001-45',
    telefone: '(62) 3987-6543',
    email: 'contato@coliseum.com.br',
    enderecoId: 'endereco-005',
    grupoEmpresarialId: 'grupo-002',
    ativo: true,
    locais: [], // ✅ ATUALIZADO: era suites, agora é locais
    createdAt: '2024-01-25T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z'
  },
  {
    id: 'cliente-006',
    nome: 'Coliseum Premium Ltda',
    cnpj: '23.456.789/0002-26',
    telefone: '(62) 3987-6544',
    email: 'contato@coliseumpremium.com.br',
    enderecoId: 'endereco-006',
    grupoEmpresarialId: 'grupo-002',
    ativo: true,
    locais: [], // ✅ ATUALIZADO: era suites, agora é locais
    createdAt: '2024-01-30T00:00:00Z',
    updatedAt: '2024-01-30T00:00:00Z'
  },
  // 4 clientes independentes
  {
    id: 'cliente-007',
    nome: 'Passion Setor Oeste',
    cnpj: '34.567.890/0001-23',
    telefone: '(62) 3345-6789',
    email: 'contato@passionoeste.com.br',
    enderecoId: 'endereco-007',
    ativo: true,
    locais: [], // ✅ ATUALIZADO: era suites, agora é locais
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-02-01T00:00:00Z'
  },
  {
    id: 'cliente-008',
    nome: 'Hotel Executivo Centro',
    cnpj: '45.678.901/0001-67',
    telefone: '(62) 3567-8901',
    email: 'contato@executivocentro.com.br',
    enderecoId: 'endereco-008',
    ativo: true,
    locais: [], // ✅ ATUALIZADO: era suites, agora é locais
    createdAt: '2024-02-05T00:00:00Z',
    updatedAt: '2024-02-05T00:00:00Z'
  },
  {
    id: 'cliente-009',
    nome: 'Motel Dreams',
    cnpj: '56.789.012/0001-89',
    telefone: '(62) 3678-9012',
    email: 'contato@dreams.com.br',
    enderecoId: 'endereco-009',
    ativo: true,
    locais: [], // ✅ ATUALIZADO: era suites, agora é locais
    createdAt: '2024-02-10T00:00:00Z',
    updatedAt: '2024-02-10T00:00:00Z'
  },
  {
    id: 'cliente-010',
    nome: 'Villa Romance',
    cnpj: '67.890.123/0001-01',
    telefone: '(62) 3789-0123',
    email: 'contato@villaromance.com.br',
    enderecoId: 'endereco-010',
    ativo: true,
    locais: [], // ✅ ATUALIZADO: era suites, agora é locais
    createdAt: '2024-02-15T00:00:00Z',
    updatedAt: '2024-02-15T00:00:00Z'
  }
]

// Export apenas interno para uso em outros arrays
export { clientesMockData }

// ===== CATEGORIAS DE SUÍTES (MANTIDA PARA COMPATIBILIDADE) =====
export const categoriasSuite: CategoriaSuite[] = [
  {
    id: 'cat-001',
    nome: 'Standard',
    descricao: 'Suíte padrão com amenidades básicas',
    categoriaGlobal: true
  },
  {
    id: 'cat-002', 
    nome: 'Luxo',
    descricao: 'Suíte premium com amenidades especiais',
    categoriaGlobal: true
  },
  {
    id: 'cat-003',
    nome: 'Presidencial',
    descricao: 'Suíte master com máximo conforto',
    categoriaGlobal: true
  },
  {
    id: 'cat-004',
    nome: 'Hidro',
    descricao: 'Suíte com hidromassagem',
    categoriaGlobal: true
  }
]

// ===== TIPOS DE EQUIPAMENTO =====
export const tiposEquipamento: TipoEquipamento[] = [
  { id: 'tipo-001', nome: 'Central', descricao: 'Central de Automação Principal', ativo: true },
  { id: 'tipo-002', nome: 'Mobee', descricao: 'Painel Mobee Touch', ativo: true },
  { id: 'tipo-003', nome: 'Mobee Android', descricao: 'Painel Mobee com Android', ativo: true },
  { id: 'tipo-004', nome: 'Mobee 485', descricao: 'Painel Mobee com comunicação RS485', ativo: true },
  { id: 'tipo-005', nome: 'Periféricos', descricao: 'Equipamentos periféricos', ativo: true },
  { id: 'tipo-006', nome: 'Teclado', descricao: 'Teclado de controle', ativo: true },
  { id: 'tipo-007', nome: 'Isound', descricao: 'Sistema de áudio', ativo: true }
]

export const modelosEquipamento: ModeloEquipamento[] = [
  { id: 'modelo-001', tipoEquipamentoId: 'tipo-001', nome: 'Rio 2 Slim (RIO2S)', fabricante: 'Ecxus', ativo: true },
  { id: 'modelo-002', tipoEquipamentoId: 'tipo-002', nome: 'Mobee Touch V2', fabricante: 'Ecxus', ativo: true },
  { id: 'modelo-003', tipoEquipamentoId: 'tipo-003', nome: 'Mobee Android V1', fabricante: 'Ecxus', ativo: true },
  { id: 'modelo-004', tipoEquipamentoId: 'tipo-004', nome: 'Mobee 485 V1', fabricante: 'Ecxus', ativo: true },
  { id: 'modelo-005', tipoEquipamentoId: 'tipo-005', nome: 'Periférico Universal', fabricante: 'Ecxus', ativo: true },
  { id: 'modelo-006', tipoEquipamentoId: 'tipo-006', nome: 'Teclado Standard', fabricante: 'Ecxus', ativo: true },
  { id: 'modelo-007', tipoEquipamentoId: 'tipo-007', nome: 'Isound Audio V1', fabricante: 'Ecxus', ativo: true }
]

export const firmwaresEquipamento: FirmwareEquipamento[] = [
  { id: 'fw-001', modeloId: 'modelo-001', versao: 'RIO2S_V9_241111', dataLancamento: '2024-11-11', ativo: true },
  { id: 'fw-002', modeloId: 'modelo-001', versao: 'RIO2S_V8_231205', dataLancamento: '2023-12-05', ativo: false },
  { id: 'fw-003', modeloId: 'modelo-002', versao: 'MOBEE_V2_240315', dataLancamento: '2024-03-15', ativo: true },
  { id: 'fw-004', modeloId: 'modelo-003', versao: 'MOBEE_AND_V1_240201', dataLancamento: '2024-02-01', ativo: true },
  { id: 'fw-005', modeloId: 'modelo-004', versao: 'MOBEE485_V1_240120', dataLancamento: '2024-01-20', ativo: true },
  { id: 'fw-006', modeloId: 'modelo-005', versao: 'PERIPH_V1_240101', dataLancamento: '2024-01-01', ativo: true },
  { id: 'fw-007', modeloId: 'modelo-006', versao: 'TECLADO_V1_231215', dataLancamento: '2023-12-15', ativo: true },
  { id: 'fw-008', modeloId: 'modelo-007', versao: 'ISOUND_V1_240210', dataLancamento: '2024-02-10', ativo: true }
]

// ===== LOCAIS (ANTIGA ESTRUTURA DE SUÍTES - AGORA ATUALIZADA) =====
export const locais: Local[] = [
  // Getan Veracruz (15 locais - todos tipo "Suite")
  ...Array.from({ length: 10 }, (_, i) => ({
    id: `local-001-${String(i + 1).padStart(2, '0')}`, // ✅ ATUALIZADO: era suite-*, agora é local-*
    clienteId: 'cliente-001',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-001', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  })),
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `local-001-${String(i + 11).padStart(2, '0')}`,
    clienteId: 'cliente-001',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-002', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(201 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  })),
  {
    id: 'local-001-15',
    clienteId: 'cliente-001',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-003', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: '301',
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  
  // Getan Novo Mundo (12 locais)
  ...Array.from({ length: 8 }, (_, i) => ({
    id: `local-002-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-002',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-001', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z'
  })),
  ...Array.from({ length: 3 }, (_, i) => ({
    id: `local-002-${String(i + 9).padStart(2, '0')}`,
    clienteId: 'cliente-002',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-002', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(201 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z'
  })),
  {
    id: 'local-002-12',
    clienteId: 'cliente-002',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-003', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: '301',
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z'
  },
  
  // Getan Aparecida (10 locais)
  ...Array.from({ length: 7 }, (_, i) => ({
    id: `local-003-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-003',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-001', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  })),
  ...Array.from({ length: 3 }, (_, i) => ({
    id: `local-003-${String(i + 8).padStart(2, '0')}`,
    clienteId: 'cliente-003',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-002', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(201 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  })),
  
  // Getan Senador Canedo (8 locais)
  ...Array.from({ length: 6 }, (_, i) => ({
    id: `local-004-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-004',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-001', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z'
  })),
  ...Array.from({ length: 2 }, (_, i) => ({
    id: `local-004-${String(i + 7).padStart(2, '0')}`,
    clienteId: 'cliente-004',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-004', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(201 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z'
  })),
  
  // Motel Coliseum (14 locais)
  ...Array.from({ length: 10 }, (_, i) => ({
    id: `local-005-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-005',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-001', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-25T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z'
  })),
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `local-005-${String(i + 11).padStart(2, '0')}`,
    clienteId: 'cliente-005',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-002', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(201 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-25T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z'
  })),
  
  // Coliseum Premium (12 locais)
  ...Array.from({ length: 8 }, (_, i) => ({
    id: `local-006-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-006',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-002', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-30T00:00:00Z',
    updatedAt: '2024-01-30T00:00:00Z'
  })),
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `local-006-${String(i + 9).padStart(2, '0')}`,
    clienteId: 'cliente-006',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-003', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(301 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-30T00:00:00Z',
    updatedAt: '2024-01-30T00:00:00Z'
  })),
  
  // Passion Setor Oeste (16 locais)
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `local-007-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-007',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-001', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-02-01T00:00:00Z'
  })),
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `local-007-${String(i + 13).padStart(2, '0')}`,
    clienteId: 'cliente-007',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-003', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(301 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-02-01T00:00:00Z'
  })),
  
  // Hotel Executivo Centro (18 locais)
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `local-008-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-008',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-001', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-02-05T00:00:00Z',
    updatedAt: '2024-02-05T00:00:00Z'
  })),
  ...Array.from({ length: 6 }, (_, i) => ({
    id: `local-008-${String(i + 13).padStart(2, '0')}`,
    clienteId: 'cliente-008',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-002', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(201 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-02-05T00:00:00Z',
    updatedAt: '2024-02-05T00:00:00Z'
  })),
  
  // Motel Dreams (9 locais)
  ...Array.from({ length: 6 }, (_, i) => ({
    id: `local-009-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-009',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-001', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-02-10T00:00:00Z',
    updatedAt: '2024-02-10T00:00:00Z'
  })),
  ...Array.from({ length: 3 }, (_, i) => ({
    id: `local-009-${String(i + 7).padStart(2, '0')}`,
    clienteId: 'cliente-009',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-004', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(201 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-02-10T00:00:00Z',
    updatedAt: '2024-02-10T00:00:00Z'
  })),
  
  // Villa Romance (6 locais)
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `local-010-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-010',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-002', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-02-15T00:00:00Z',
    updatedAt: '2024-02-15T00:00:00Z'
  })),
  ...Array.from({ length: 2 }, (_, i) => ({
    id: `local-010-${String(i + 5).padStart(2, '0')}`,
    clienteId: 'cliente-010',
    tipoLocalId: 'tipo-local-001', // ✅ NOVO: tipo "Suite"
    categoriaSuiteId: 'cat-003', // ✅ MANTIDO: categoria só para tipo "Suite"
    numero: String(301 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-02-15T00:00:00Z',
    updatedAt: '2024-02-15T00:00:00Z'
  }))
]

// Função para gerar MAC address no padrão Ecxus
const gerarMacAddress = (index: number): string => {
  const prefixos = ['00-04-A3', '00-1A-2B', '00-0C-29'] // Prefixos típicos
  const prefixo = prefixos[index % prefixos.length]
  const parte1 = String(Math.floor((index + 100) / 256)).padStart(2, '0').toUpperCase()
  const parte2 = String((index + 100) % 256).padStart(2, '0').toUpperCase() 
  const parte3 = String((index * 7 + 50) % 256).padStart(2, '0').toUpperCase()
  return `${prefixo}-${parte1}-${parte2}-${parte3}`
}

// Função para gerar IP na rede interna
const gerarIP = (clienteIndex: number, localNumber: number): string => {
  const subnet = `192.168.${clienteIndex + 1}`
  const host = localNumber || (100 + (clienteIndex * 10))
  return `${subnet}.${host}`
}

// ===== EQUIPAMENTOS (ESTRUTURA ATUALIZADA) =====
export const equipamentos: Equipamento[] = [
  // Primeiro, criar centrais para cada cliente (1 central por cliente)
  ...Array.from({ length: 10 }, (_, i) => {
    const clienteId = `cliente-${String(i + 1).padStart(3, '0')}`
    return {
      id: `equip-central-${String(i + 1).padStart(3, '0')}`,
      codigo: `CENTRAL-${String(i + 1).padStart(2, '0')}`,
      macAddress: gerarMacAddress(i),
      tcpIp: gerarIP(i, 100), // Central sempre termina em .100
      clienteId,
      localId: undefined, // ✅ ATUALIZADO: era suiteId, agora é localId - Central não fica em local específico
      tipoEquipamentoId: 'tipo-001', // Central
      modeloId: 'modelo-001', // Rio 2 Slim
      firmwareId: Math.random() > 0.3 ? 'fw-001' : 'fw-002', // 70% firmware novo, 30% antigo
      funcoes: 'Central de Automação',
      tvTe: '',
      canaisTv: '',
      nomes: `Central ${i + 1}`,
      cenario: 'Sistema Principal',
      defeito: Math.random() > 0.95, // 5% com defeito
      livre: false, // Central sempre associada
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    }
  }),
  
  // Depois, criar equipamentos para cada local (1 painel por local)
  ...locais.map((local, index) => {
    const clienteIndex = parseInt(local.clienteId.split('-')[1]) - 1
    const localNumber = parseInt(local.numero)
    
    // Definir tipo de painel baseado no cliente e categoria da suíte
    let tipoEquipamentoId = 'tipo-002' // Mobee padrão
    let modeloId = 'modelo-002'
    let firmwareId = 'fw-003'
    
    // Alguns clientes usam Mobee Android nas suítes premium
    if (local.categoriaSuiteId === 'cat-003') { // Presidencial
      tipoEquipamentoId = 'tipo-003' // Mobee Android
      modeloId = 'modelo-003'
      firmwareId = 'fw-004'
    } else if (clienteIndex % 3 === 0) { // Alguns clientes usam Mobee 485
      tipoEquipamentoId = 'tipo-004' // Mobee 485
      modeloId = 'modelo-004'
      firmwareId = 'fw-005'
    }
    
    return {
      id: `equip-${String(index + 11).padStart(3, '0')}`, // +11 para não conflitar com centrais
      codigo: `${tipoEquipamentoId === 'tipo-002' ? 'MOBEE' : tipoEquipamentoId === 'tipo-003' ? 'MOBAND' : 'MOB485'}-${local.numero}`,
      macAddress: gerarMacAddress(index + 10),
      tcpIp: gerarIP(clienteIndex, localNumber),
      clienteId: local.clienteId,
      localId: local.id, // ✅ ATUALIZADO: era suiteId, agora é localId
      tipoEquipamentoId,
      modeloId,
      firmwareId,
      funcoes: `Controle Local ${local.numero}`,
      tvTe: 'TV1,TV2,TE1',
      canaisTv: '1,2,3,4,5,6',
      nomes: `Painel ${local.numero}`,
      cenario: `Cenário Local ${local.numero}`,
      defeito: Math.random() > 0.92, // 8% com defeito
      livre: false, // Todos associados ao seu local
      createdAt: local.createdAt,
      updatedAt: local.updatedAt
    }
  }),
  
  // Alguns equipamentos periféricos livres (não associados)
  ...Array.from({ length: 15 }, (_, i) => {
    const clienteIndex = i % 10
    const clienteId = `cliente-${String(clienteIndex + 1).padStart(3, '0')}`
    const tipos = ['tipo-005', 'tipo-006', 'tipo-007'] // Periféricos, Teclado, Isound
    const tipoIndex = i % tipos.length
    
    return {
      id: `equip-livre-${String(i + 1).padStart(3, '0')}`,
      codigo: `LIVRE-${String(i + 1).padStart(3, '0')}`,
      macAddress: gerarMacAddress(i + 200),
      tcpIp: gerarIP(clienteIndex, 200 + i),
      clienteId,
      localId: undefined, // ✅ ATUALIZADO: era suiteId, agora é localId - Livres
      tipoEquipamentoId: tipos[tipoIndex],
      modeloId: `modelo-${String(parseInt(tipos[tipoIndex].split('-')[1]) + 4).padStart(3, '0')}`,
      firmwareId: `fw-${String(parseInt(tipos[tipoIndex].split('-')[1]) + 5).padStart(3, '0')}`,
      funcoes: 'Equipamento de reserva',
      tvTe: '',
      canaisTv: '',
      nomes: `Equipamento Livre ${i + 1}`,
      cenario: 'Estoque',
      defeito: Math.random() > 0.85, // 15% com defeito (estoque pode ter mais problemas)
      livre: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z'
    }
  })
]

// ===== ALIAS DE COMPATIBILIDADE =====
// ✅ ALIAS: manter suites funcionando temporariamente
export const suites = locais; // Compatibilidade temporária

/*
MIGRAÇÃO SUITE → LOCAL CONCLUÍDA SEM DUPLICAÇÕES:

✅ ERRO CORRIGIDO: Removidas duplicações de export
✅ 1. Imports atualizados (Local, TipoLocal)
✅ 2. Criado array tiposLocal com 4 tipos pré-definidos
✅ 3. Array suites → locais renomeado
✅ 4. Todos os locais têm tipoLocalId = "tipo-local-001" (Suite)
✅ 5. Mantido categoriaSuiteId para todos (regra: só quando tipo = Suite)
✅ 6. Cliente.suites → Cliente.locais
✅ 7. Equipamento.suiteId → Equipamento.localId
✅ 8. Alias de compatibilidade: export const suites = locais

ESTRUTURA FINAL:
- 120 locais (todos tipo "Suite") 
- 4 tipos de local pré-definidos
- Relacionamentos atualizados
- Compatibilidade mantida
- SEM ERROS DE TYPESCRIPT
*/
import { 
  GrupoEmpresarial, 
  Cliente, 
  Endereco, 
  Suite, 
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

// ===== CLIENTES (ESTRUTURA CORRETA) =====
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
    suites: [],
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
    suites: [],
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
    suites: [],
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
    suites: [],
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
    suites: [],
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
    suites: [],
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
    suites: [],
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
    suites: [],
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
    suites: [],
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
    suites: [],
    createdAt: '2024-02-15T00:00:00Z',
    updatedAt: '2024-02-15T00:00:00Z'
  }
]

// Export apenas interno para uso em outros arrays
export { clientesMockData }

// ===== CATEGORIAS DE SUÍTES =====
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
  { id: 'tipo-001', nome: 'Central de Automação', descricao: 'Central principal de controle', ativo: true },
  { id: 'tipo-002', nome: 'Painel de TV', descricao: 'Controle de televisão', ativo: true },
  { id: 'tipo-003', nome: 'Painel de AR', descricao: 'Controle de ar-condicionado', ativo: true },
  { id: 'tipo-004', nome: 'Painel de Iluminação', descricao: 'Controle de luzes', ativo: true },
  { id: 'tipo-005', nome: 'Painel Multiuso', descricao: 'Controle múltiplas funções', ativo: true }
]

export const modelosEquipamento: ModeloEquipamento[] = [
  { id: 'modelo-001', tipoEquipamentoId: 'tipo-001', nome: 'Central Master V3', fabricante: 'Ecxus', ativo: true },
  { id: 'modelo-002', tipoEquipamentoId: 'tipo-002', nome: 'TV Panel Pro', fabricante: 'Ecxus', ativo: true },
  { id: 'modelo-003', tipoEquipamentoId: 'tipo-003', nome: 'AC Controller Plus', fabricante: 'Ecxus', ativo: true },
  { id: 'modelo-004', tipoEquipamentoId: 'tipo-004', nome: 'Light Manager', fabricante: 'Ecxus', ativo: true },
  { id: 'modelo-005', tipoEquipamentoId: 'tipo-005', nome: 'Multi Panel X1', fabricante: 'Ecxus', ativo: true }
]

export const firmwaresEquipamento: FirmwareEquipamento[] = [
  { id: 'fw-001', modeloId: 'modelo-001', versao: '3.2.1', dataLancamento: '2024-01-15', ativo: true },
  { id: 'fw-002', modeloId: 'modelo-002', versao: '2.1.5', dataLancamento: '2024-01-10', ativo: true },
  { id: 'fw-003', modeloId: 'modelo-003', versao: '1.8.3', dataLancamento: '2024-01-20', ativo: true },
  { id: 'fw-004', modeloId: 'modelo-004', versao: '2.5.2', dataLancamento: '2024-01-25', ativo: true },
  { id: 'fw-005', modeloId: 'modelo-005', versao: '1.4.7', dataLancamento: '2024-01-30', ativo: true }
]

// ===== SUÍTES (120 suítes distribuídas entre os clientes) =====
export const suites: Suite[] = [
  // Getan Veracruz (15 suítes)
  ...Array.from({ length: 10 }, (_, i) => ({
    id: `suite-001-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-001',
    categoriaSuiteId: 'cat-001',
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  })),
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `suite-001-${String(i + 11).padStart(2, '0')}`,
    clienteId: 'cliente-001',
    categoriaSuiteId: 'cat-002',
    numero: String(201 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  })),
  {
    id: 'suite-001-15',
    clienteId: 'cliente-001',
    categoriaSuiteId: 'cat-003',
    numero: '301',
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  
  // Getan Novo Mundo (12 suítes)
  ...Array.from({ length: 8 }, (_, i) => ({
    id: `suite-002-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-002',
    categoriaSuiteId: 'cat-001',
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z'
  })),
  ...Array.from({ length: 3 }, (_, i) => ({
    id: `suite-002-${String(i + 9).padStart(2, '0')}`,
    clienteId: 'cliente-002',
    categoriaSuiteId: 'cat-002',
    numero: String(201 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z'
  })),
  {
    id: 'suite-002-12',
    clienteId: 'cliente-002',
    categoriaSuiteId: 'cat-003',
    numero: '301',
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z'
  },
  
  // Getan Aparecida (10 suítes)
  ...Array.from({ length: 7 }, (_, i) => ({
    id: `suite-003-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-003',
    categoriaSuiteId: 'cat-001',
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  })),
  ...Array.from({ length: 3 }, (_, i) => ({
    id: `suite-003-${String(i + 8).padStart(2, '0')}`,
    clienteId: 'cliente-003',
    categoriaSuiteId: 'cat-002',
    numero: String(201 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  })),
  
  // Getan Senador Canedo (8 suítes)
  ...Array.from({ length: 6 }, (_, i) => ({
    id: `suite-004-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-004',
    categoriaSuiteId: 'cat-001',
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z'
  })),
  ...Array.from({ length: 2 }, (_, i) => ({
    id: `suite-004-${String(i + 7).padStart(2, '0')}`,
    clienteId: 'cliente-004',
    categoriaSuiteId: 'cat-004',
    numero: String(201 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z'
  })),
  
  // Motel Coliseum (14 suítes)
  ...Array.from({ length: 10 }, (_, i) => ({
    id: `suite-005-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-005',
    categoriaSuiteId: 'cat-001',
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-25T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z'
  })),
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `suite-005-${String(i + 11).padStart(2, '0')}`,
    clienteId: 'cliente-005',
    categoriaSuiteId: 'cat-002',
    numero: String(201 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-25T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z'
  })),
  
  // Coliseum Premium (12 suítes)
  ...Array.from({ length: 8 }, (_, i) => ({
    id: `suite-006-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-006',
    categoriaSuiteId: 'cat-002',
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-30T00:00:00Z',
    updatedAt: '2024-01-30T00:00:00Z'
  })),
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `suite-006-${String(i + 9).padStart(2, '0')}`,
    clienteId: 'cliente-006',
    categoriaSuiteId: 'cat-003',
    numero: String(301 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-01-30T00:00:00Z',
    updatedAt: '2024-01-30T00:00:00Z'
  })),
  
  // Passion Setor Oeste (16 suítes)
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `suite-007-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-007',
    categoriaSuiteId: 'cat-001',
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-02-01T00:00:00Z'
  })),
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `suite-007-${String(i + 13).padStart(2, '0')}`,
    clienteId: 'cliente-007',
    categoriaSuiteId: 'cat-003',
    numero: String(301 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-02-01T00:00:00Z'
  })),
  
  // Hotel Executivo Centro (18 suítes)
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `suite-008-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-008',
    categoriaSuiteId: 'cat-001',
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-02-05T00:00:00Z',
    updatedAt: '2024-02-05T00:00:00Z'
  })),
  ...Array.from({ length: 6 }, (_, i) => ({
    id: `suite-008-${String(i + 13).padStart(2, '0')}`,
    clienteId: 'cliente-008',
    categoriaSuiteId: 'cat-002',
    numero: String(201 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-02-05T00:00:00Z',
    updatedAt: '2024-02-05T00:00:00Z'
  })),
  
  // Motel Dreams (9 suítes)
  ...Array.from({ length: 6 }, (_, i) => ({
    id: `suite-009-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-009',
    categoriaSuiteId: 'cat-001',
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-02-10T00:00:00Z',
    updatedAt: '2024-02-10T00:00:00Z'
  })),
  ...Array.from({ length: 3 }, (_, i) => ({
    id: `suite-009-${String(i + 7).padStart(2, '0')}`,
    clienteId: 'cliente-009',
    categoriaSuiteId: 'cat-004',
    numero: String(201 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-02-10T00:00:00Z',
    updatedAt: '2024-02-10T00:00:00Z'
  })),
  
  // Villa Romance (6 suítes)
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `suite-010-${String(i + 1).padStart(2, '0')}`,
    clienteId: 'cliente-010',
    categoriaSuiteId: 'cat-002',
    numero: String(101 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-02-15T00:00:00Z',
    updatedAt: '2024-02-15T00:00:00Z'
  })),
  ...Array.from({ length: 2 }, (_, i) => ({
    id: `suite-010-${String(i + 5).padStart(2, '0')}`,
    clienteId: 'cliente-010',
    categoriaSuiteId: 'cat-003',
    numero: String(301 + i),
    ativo: true,
    equipamentos: [],
    createdAt: '2024-02-15T00:00:00Z',
    updatedAt: '2024-02-15T00:00:00Z'
  }))
]

// Função para gerar MAC address fictício
const gerarMacAddress = (index: number): string => {
  const mac = `00:1A:2B:${String(Math.floor(index / 256)).padStart(2, '0')}:${String(index % 256).padStart(2, '0')}:${String((index * 7) % 256).padStart(2, '0')}`
  return mac
}

// ===== EQUIPAMENTOS (200 equipamentos distribuídos entre os clientes) =====
export const equipamentos: Equipamento[] = Array.from({ length: 200 }, (_, i) => {
  const clienteIndex = i % 10
  const clienteId = `cliente-${String(clienteIndex + 1).padStart(3, '0')}`
  const tipoIndex = i % tiposEquipamento.length
  const modeloIndex = i % modelosEquipamento.length
  
  // Buscar suítes do cliente para associação
  const suitesDoCliente = suites.filter(s => s.clienteId === clienteId)
  
  // 70% dos equipamentos associados a suítes, 30% livres
  const isAssociado = Math.random() > 0.3 && suitesDoCliente.length > 0
  const suiteId = isAssociado ? suitesDoCliente[Math.floor(Math.random() * suitesDoCliente.length)]?.id : undefined
  
  return {
    id: `equip-${String(i + 1).padStart(3, '0')}`,
    codigo: `ECX${String(i + 1).padStart(4, '0')}`,
    macAddress: gerarMacAddress(i),
    clienteId,
    suiteId,
    tipoEquipamentoId: tiposEquipamento[tipoIndex].id,
    modeloId: modelosEquipamento[modeloIndex].id,
    firmwareId: firmwaresEquipamento[modeloIndex].id,
    funcoes: `Função ${['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)]}`,
    tvTe: Math.random() > 0.5 ? 'TV1,TV2' : 'TE1',
    canaisTv: '1,2,3,4,5',
    nomes: `Equipamento ${i + 1}`,
    cenario: `Cenário ${Math.floor(Math.random() * 5) + 1}`,
    defeito: Math.random() > 0.9, // 10% com defeito
    livre: !isAssociado,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
})

// Remoção das unidadesCliente - não existe mais na nova estrutura

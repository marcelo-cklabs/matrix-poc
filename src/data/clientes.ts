import { Cliente } from '../types'

export const clientes: Cliente[] = [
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
    locais: [
      // 10 suítes Standard
      ...Array.from({ length: 10 }, (_, i) => ({
        id: `local-001-${String(i + 1).padStart(2, '0')}`,
        clienteId: 'cliente-001',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-001',
        numero: String(101 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
      })),
      // 4 suítes Luxo
      ...Array.from({ length: 4 }, (_, i) => ({
        id: `local-001-${String(i + 11).padStart(2, '0')}`,
        clienteId: 'cliente-001',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-002',
        numero: String(201 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
      })),
      // 1 suíte Presidencial
      {
        id: 'local-001-15',
        clienteId: 'cliente-001',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-003',
        numero: '301',
        ativo: true,
        equipamentos: [],
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
      }
    ],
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
    locais: [
      // 8 suítes Standard
      ...Array.from({ length: 8 }, (_, i) => ({
        id: `local-002-${String(i + 1).padStart(2, '0')}`,
        clienteId: 'cliente-002',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-001',
        numero: String(101 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-01-10T00:00:00Z',
        updatedAt: '2024-01-10T00:00:00Z'
      })),
      // 3 suítes Luxo
      ...Array.from({ length: 3 }, (_, i) => ({
        id: `local-002-${String(i + 9).padStart(2, '0')}`,
        clienteId: 'cliente-002',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-002',
        numero: String(201 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-01-10T00:00:00Z',
        updatedAt: '2024-01-10T00:00:00Z'
      })),
      // 1 suíte Presidencial
      {
        id: 'local-002-12',
        clienteId: 'cliente-002',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-003',
        numero: '301',
        ativo: true,
        equipamentos: [],
        createdAt: '2024-01-10T00:00:00Z',
        updatedAt: '2024-01-10T00:00:00Z'
      }
    ],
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
    locais: [
      // 7 suítes Standard
      ...Array.from({ length: 7 }, (_, i) => ({
        id: `local-003-${String(i + 1).padStart(2, '0')}`,
        clienteId: 'cliente-003',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-001',
        numero: String(101 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-01-15T00:00:00Z',
        updatedAt: '2024-01-15T00:00:00Z'
      })),
      // 3 suítes Luxo
      ...Array.from({ length: 3 }, (_, i) => ({
        id: `local-003-${String(i + 8).padStart(2, '0')}`,
        clienteId: 'cliente-003',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-002',
        numero: String(201 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-01-15T00:00:00Z',
        updatedAt: '2024-01-15T00:00:00Z'
      }))
    ],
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
    locais: [
      // 6 suítes Standard
      ...Array.from({ length: 6 }, (_, i) => ({
        id: `local-004-${String(i + 1).padStart(2, '0')}`,
        clienteId: 'cliente-004',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-001',
        numero: String(101 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-01-20T00:00:00Z',
        updatedAt: '2024-01-20T00:00:00Z'
      })),
      // 2 suítes Hidro
      ...Array.from({ length: 2 }, (_, i) => ({
        id: `local-004-${String(i + 7).padStart(2, '0')}`,
        clienteId: 'cliente-004',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-004',
        numero: String(201 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-01-20T00:00:00Z',
        updatedAt: '2024-01-20T00:00:00Z'
      }))
    ],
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
    locais: [
      // 10 suítes Standard
      ...Array.from({ length: 10 }, (_, i) => ({
        id: `local-005-${String(i + 1).padStart(2, '0')}`,
        clienteId: 'cliente-005',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-001',
        numero: String(101 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-01-25T00:00:00Z',
        updatedAt: '2024-01-25T00:00:00Z'
      })),
      // 4 suítes Luxo
      ...Array.from({ length: 4 }, (_, i) => ({
        id: `local-005-${String(i + 11).padStart(2, '0')}`,
        clienteId: 'cliente-005',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-002',
        numero: String(201 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-01-25T00:00:00Z',
        updatedAt: '2024-01-25T00:00:00Z'
      }))
    ],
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
    locais: [
      // 8 suítes Luxo
      ...Array.from({ length: 8 }, (_, i) => ({
        id: `local-006-${String(i + 1).padStart(2, '0')}`,
        clienteId: 'cliente-006',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-002',
        numero: String(101 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-01-30T00:00:00Z',
        updatedAt: '2024-01-30T00:00:00Z'
      })),
      // 4 suítes Presidencial
      ...Array.from({ length: 4 }, (_, i) => ({
        id: `local-006-${String(i + 9).padStart(2, '0')}`,
        clienteId: 'cliente-006',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-003',
        numero: String(301 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-01-30T00:00:00Z',
        updatedAt: '2024-01-30T00:00:00Z'
      }))
    ],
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
    locais: [
      // 12 suítes Standard
      ...Array.from({ length: 12 }, (_, i) => ({
        id: `local-007-${String(i + 1).padStart(2, '0')}`,
        clienteId: 'cliente-007',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-001',
        numero: String(101 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-02-01T00:00:00Z',
        updatedAt: '2024-02-01T00:00:00Z'
      })),
      // 4 suítes Presidencial
      ...Array.from({ length: 4 }, (_, i) => ({
        id: `local-007-${String(i + 13).padStart(2, '0')}`,
        clienteId: 'cliente-007',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-003',
        numero: String(301 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-02-01T00:00:00Z',
        updatedAt: '2024-02-01T00:00:00Z'
      }))
    ],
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
    locais: [
      // 12 suítes Standard
      ...Array.from({ length: 12 }, (_, i) => ({
        id: `local-008-${String(i + 1).padStart(2, '0')}`,
        clienteId: 'cliente-008',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-001',
        numero: String(101 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-02-05T00:00:00Z',
        updatedAt: '2024-02-05T00:00:00Z'
      })),
      // 6 suítes Luxo
      ...Array.from({ length: 6 }, (_, i) => ({
        id: `local-008-${String(i + 13).padStart(2, '0')}`,
        clienteId: 'cliente-008',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-002',
        numero: String(201 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-02-05T00:00:00Z',
        updatedAt: '2024-02-05T00:00:00Z'
      }))
    ],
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
    locais: [
      // 6 suítes Standard
      ...Array.from({ length: 6 }, (_, i) => ({
        id: `local-009-${String(i + 1).padStart(2, '0')}`,
        clienteId: 'cliente-009',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-001',
        numero: String(101 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-02-10T00:00:00Z',
        updatedAt: '2024-02-10T00:00:00Z'
      })),
      // 3 suítes Hidro
      ...Array.from({ length: 3 }, (_, i) => ({
        id: `local-009-${String(i + 7).padStart(2, '0')}`,
        clienteId: 'cliente-009',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-004',
        numero: String(201 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-02-10T00:00:00Z',
        updatedAt: '2024-02-10T00:00:00Z'
      }))
    ],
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
    locais: [
      // 4 suítes Luxo
      ...Array.from({ length: 4 }, (_, i) => ({
        id: `local-010-${String(i + 1).padStart(2, '0')}`,
        clienteId: 'cliente-010',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-002',
        numero: String(101 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-02-15T00:00:00Z',
        updatedAt: '2024-02-15T00:00:00Z'
      })),
      // 2 suítes Presidencial
      ...Array.from({ length: 2 }, (_, i) => ({
        id: `local-010-${String(i + 5).padStart(2, '0')}`,
        clienteId: 'cliente-010',
        tipoLocalId: 'tipo-local-suite',
        categoriaSuiteId: 'cat-003',
        numero: String(301 + i),
        ativo: true,
        equipamentos: [],
        createdAt: '2024-02-15T00:00:00Z',
        updatedAt: '2024-02-15T00:00:00Z'
      }))
    ],
    createdAt: '2024-02-15T00:00:00Z',
    updatedAt: '2024-02-15T00:00:00Z'
  }
]

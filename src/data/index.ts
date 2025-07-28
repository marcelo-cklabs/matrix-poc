// Arquivo principal de dados consolidados para o Sistema Matrix
export * from './geografia'
export * from './enderecos'
export * from './grupos-empresariais'
export * from './clientes'
export * from './usuarios-ecxus'
export * from './chamados'

// ===== EXPORTS ATUALIZADOS (SUITE → LOCAL) =====
export { 
  equipamentos, 
  locais, // ✅ NOVO: locais principais
  tiposLocal, // ✅ NOVO: tipos de local
  suites, // ✅ COMPATIBILIDADE: alias para locais
  categoriasSuite, 
  tiposEquipamento, 
  modelosEquipamento, 
  firmwaresEquipamento 
} from './mock-data'

import { DashboardData, EstatisticasChamados } from '../types'
import { chamados } from './chamados'
import { clientes } from './clientes'
import { usuariosEcxus } from './usuarios-ecxus'
import { equipamentos } from './mock-data'

// ===== ESTATÍSTICAS DE CHAMADOS =====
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
  
  // Por usuário (chamados totais)
  chamadosPorUsuario: [
    { usuarioId: 'user-ecxus-001', nome: 'Carlos Roberto Silva', total: 12 },
    { usuarioId: 'user-ecxus-002', nome: 'Ana Paula Oliveira', total: 11 },
    { usuarioId: 'user-ecxus-003', nome: 'João Marcos Santos', total: 9 },
    { usuarioId: 'user-ecxus-004', nome: 'Maria Fernanda Costa', total: 10 },
    { usuarioId: 'user-ecxus-005', nome: 'Rafael Pereira Lima', total: 8 }
  ],
  
  // Por cliente
  chamadosPorCliente: [
    { clienteId: 'cliente-001', nome: 'Getan Veracruz', total: 8 },
    { clienteId: 'cliente-002', nome: 'Getan Novo Mundo', total: 6 },
    { clienteId: 'cliente-003', nome: 'Getan Aparecida', total: 4 },
    { clienteId: 'cliente-004', nome: 'Getan Senador Canedo', total: 3 },
    { clienteId: 'cliente-005', nome: 'Motel Coliseum', total: 7 },
    { clienteId: 'cliente-006', nome: 'Coliseum Premium', total: 5 },
    { clienteId: 'cliente-007', nome: 'Passion Setor Oeste', total: 6 },
    { clienteId: 'cliente-008', nome: 'Hotel Executivo Centro', total: 4 },
    { clienteId: 'cliente-009', nome: 'Motel Dreams', total: 4 },
    { clienteId: 'cliente-010', nome: 'Villa Romance', total: 3 }
  ]
}

// ===== DASHBOARD DATA =====
export const dashboardData: DashboardData = {
  resumo: {
    totalChamadosAbertos: 8,
    totalPaineisNaoAssociados: 15, // 30% dos 50 equipamentos principais
    totalEquipamentos: 50,
    taxaAssociacao: 70,
    // Métricas de chamados
    chamadosEmAndamento: 5,
    chamadosResolvidos: 8,
    tempoMedioResolucao: 8.5 // em horas
  },
  graficos: {
    chamadosPorCliente: [
      { nome: 'Getan Veracruz', total: 8 },
      { nome: 'Motel Coliseum', total: 7 },
      { nome: 'Getan Novo Mundo', total: 6 },
      { nome: 'Passion Setor Oeste', total: 6 },
      { nome: 'Coliseum Premium', total: 5 }
    ],
    paineisNaoAssociadosPorCliente: [
      { nome: 'Rede Getan', total: 8 },  // Agrupado por grupo empresarial
      { nome: 'Grupo Coliseum', total: 4 },
      { nome: 'Clientes Independentes', total: 3 }
    ],
    // Gráficos de chamados
    chamadosPorStatus: [
      { status: 'Fechados', total: 25 },
      { status: 'Abertos', total: 8 },
      { status: 'Resolvidos', total: 8 },
      { status: 'Em Andamento', total: 5 },
      { status: 'Atribuídos', total: 4 }
    ],
    chamadosPorCategoria: [
      { categoria: 'Hardware', total: 32 },
      { categoria: 'Software', total: 18 }
    ],
    chamadosPorPrioridade: [
      { prioridade: 'Média', total: 25 },
      { prioridade: 'Alta', total: 12 },
      { prioridade: 'Baixa', total: 10 },
      { prioridade: 'Crítica', total: 3 }
    ]
  },
  atividades: [
    {
      id: 'ativ-001',
      tipo: 'chamado_aberto',
      descricao: 'Novo chamado: Erro E12 no painel de ar-condicionado',
      timestamp: '2024-07-13T11:30:00Z',
      clienteNome: 'Getan Novo Mundo',
      usuarioNome: 'Ana Paula Oliveira'
    },
    {
      id: 'ativ-002', 
      tipo: 'chamado_atribuido',
      descricao: 'Chamado atribuído: Painel touchscreen não responde',
      timestamp: '2024-07-13T09:30:00Z',
      clienteNome: 'Coliseum Premium',
      usuarioNome: 'Maria Fernanda Costa'
    },
    {
      id: 'ativ-003',
      tipo: 'chamado_fechado',
      descricao: 'Chamado fechado: Atualização de firmware concluída',
      timestamp: '2024-07-12T16:45:00Z',
      clienteNome: 'Hotel Executivo Centro',
      usuarioNome: 'João Marcos Santos'
    },
    {
      id: 'ativ-004',
      tipo: 'equipamento_associado',
      descricao: 'Equipamento ECX0089 associado ao local 205', // ✅ ATUALIZADO: mais genérico
      timestamp: '2024-07-12T14:20:00Z',
      clienteNome: 'Getan Veracruz'
    },
    {
      id: 'ativ-005',
      tipo: 'chamado_aberto',
      descricao: 'Novo chamado: Sistema de TV não liga automaticamente',
      timestamp: '2024-07-12T10:15:00Z',
      clienteNome: 'Motel Dreams',
      usuarioNome: 'Rafael Pereira Lima'
    },
    {
      id: 'ativ-006',
      tipo: 'chamado_fechado',
      descricao: 'Chamado fechado: Configuração de novos cenários concluída',
      timestamp: '2024-07-11T15:30:00Z',
      clienteNome: 'Villa Romance',
      usuarioNome: 'Maria Fernanda Costa'
    },
    {
      id: 'ativ-007',
      tipo: 'cliente_cadastrado',
      descricao: 'Novo cliente cadastrado no sistema',
      timestamp: '2024-07-11T09:45:00Z',
      clienteNome: 'Villa Romance',
      usuarioNome: 'Carlos Roberto Silva'
    },
    {
      id: 'ativ-008',
      tipo: 'equipamento_associado',
      descricao: 'Equipamento ECX0156 associado ao local 302', // ✅ ATUALIZADO: mais genérico
      timestamp: '2024-07-10T14:30:00Z',
      clienteNome: 'Passion Setor Oeste'
    }
  ]
}

// ===== NOTAS DE MIGRAÇÃO =====

/*
MIGRAÇÃO SUITE → LOCAL CONCLUÍDA:

✅ FASE 1.1: Interfaces TypeScript atualizadas
✅ FASE 1.2: Dados mockados migrados

ESTRUTURA ATUAL:
- GrupoEmpresarial → Cliente → Local (com TipoLocal)
- 4 tipos de local pré-definidos: Suite, Recepção, Lavanderia, Cozinha
- 120 locais (todos tipo "Suite" com categorias mantidas)
- Equipamentos agora usam localId ao invés de suiteId
- Compatibilidade mantida via alias: export const suites = locais

PRÓXIMA FASE: 2.1 - APIs (Backend)
*/
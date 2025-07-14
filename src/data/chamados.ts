import { Chamado } from '../types'

export const chamados: Chamado[] = [
  // ========== CHAMADOS FECHADOS (25 chamados) ==========
  
  {
    id: 'chamado-001',
    clienteId: 'cliente-001', // Getan Veracruz
    suiteId: 'suite-001-05',
    equipamentoId: 'equip-015',
    titulo: 'Ar-condicionado não responde ao controle',
    descricao: 'Cliente relata que o ar-condicionado da suíte 105 não está respondendo aos comandos do painel de controle. LED do painel aceso normalmente.',
    categoria: 'hardware',
    prioridade: 'alta',
    nomeContato: 'Roberto Getan',
    telefoneContato: '(62) 98765-4321',
    emailContato: 'roberto@getanveracruz.com.br',
    status: 'fechado',
    abertoPor: 'user-ecxus-002',
    atribuidoPara: 'user-ecxus-002',
    dataAbertura: '2024-06-15T14:30:00Z',
    dataAtribuicao: '2024-06-15T14:30:00Z',
    dataInicio: '2024-06-15T15:45:00Z',
    dataResolucao: '2024-06-15T17:20:00Z',
    dataFechamento: '2024-06-15T17:30:00Z',
    tempoResolucao: 180, // 3 horas
    historico: [],
    createdAt: '2024-06-15T14:30:00Z',
    updatedAt: '2024-06-15T17:30:00Z',
    createdBy: 'user-ecxus-002',
    updatedBy: 'user-ecxus-002'
  },
  
  {
    id: 'chamado-002',
    clienteId: 'cliente-002', // Getan Novo Mundo
    titulo: 'Central de automação offline',
    descricao: 'Sistema de automação da unidade não consegue conectar com a internet desde ontem à noite. Todos os painéis mostram erro de conexão.',
    categoria: 'software',
    prioridade: 'critica',
    nomeContato: 'Marcia Sousa',
    telefoneContato: '(62) 99887-6655',
    status: 'fechado',
    abertoPor: 'user-ecxus-001',
    atribuidoPara: 'user-ecxus-003',
    dataAbertura: '2024-06-20T08:15:00Z',
    dataAtribuicao: '2024-06-20T08:20:00Z',
    dataInicio: '2024-06-20T09:30:00Z',
    dataResolucao: '2024-06-20T12:45:00Z',
    dataFechamento: '2024-06-20T13:00:00Z',
    tempoResolucao: 285, // 4h45min
    historico: [],
    createdAt: '2024-06-20T08:15:00Z',
    updatedAt: '2024-06-20T13:00:00Z',
    createdBy: 'user-ecxus-001',
    updatedBy: 'user-ecxus-003'
  },
  
  {
    id: 'chamado-003',
    clienteId: 'cliente-005', // Motel Coliseum
    suiteId: 'suite-005-08',
    equipamentoId: 'equip-078',
    titulo: 'TV não exibe canais',
    descricao: 'Televisão liga normalmente mas não consegue sintonizar nenhum canal. Tela fica azul com mensagem "Sem Sinal".',
    categoria: 'hardware',
    prioridade: 'media',
    nomeContato: 'Francisco Oliveira',
    telefoneContato: '(62) 97654-3210',
    status: 'fechado',
    abertoPor: 'user-ecxus-004',
    atribuidoPara: 'user-ecxus-004',
    dataAbertura: '2024-06-25T16:20:00Z',
    dataAtribuicao: '2024-06-25T16:20:00Z',
    dataInicio: '2024-06-26T08:00:00Z',
    dataResolucao: '2024-06-26T10:30:00Z',
    dataFechamento: '2024-06-26T10:45:00Z',
    tempoResolucao: 1105, // 18h25min
    historico: [],
    createdAt: '2024-06-25T16:20:00Z',
    updatedAt: '2024-06-26T10:45:00Z',
    createdBy: 'user-ecxus-004',
    updatedBy: 'user-ecxus-004'
  },
  
  // Mais 22 chamados fechados (resumidos)
  ...Array.from({ length: 22 }, (_, i) => ({
    id: `chamado-${String(i + 4).padStart(3, '0')}`,
    clienteId: ['cliente-001', 'cliente-002', 'cliente-003', 'cliente-004', 'cliente-005', 'cliente-006', 'cliente-007', 'cliente-008', 'cliente-009', 'cliente-010'][i % 10],
    suiteId: i % 3 === 0 ? `suite-${String((i % 10) + 1).padStart(3, '0')}-${String((i % 12) + 1).padStart(2, '0')}` : undefined,
    equipamentoId: i % 2 === 0 ? `equip-${String(i + 50).padStart(3, '0')}` : undefined,
    titulo: [
      'Problema resolvido na TV',
      'Configuração de cenários concluída',
      'Manutenção preventiva realizada',
      'Troca de equipamento defeituoso',
      'Calibração de sensores',
      'Atualização de sistema',
      'Reparo em painel touchscreen',
      'Configuração de nova funcionalidade'
    ][i % 8],
    descricao: 'Problema técnico resolvido conforme procedimento padrão.',
    categoria: i % 2 === 0 ? 'hardware' : 'software',
    prioridade: ['baixa', 'media', 'alta'][i % 3],
    nomeContato: `Contato ${i + 4}`,
    telefoneContato: `(62) 9${String(i + 1000).substring(1)}`,
    status: 'fechado' as const,
    abertoPor: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`,
    atribuidoPara: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`,
    dataAbertura: new Date(2024, 5, 10 + i).toISOString(),
    dataFechamento: new Date(2024, 5, 11 + i).toISOString(),
    tempoResolucao: 480 + (i * 30), // 8h + variação
    historico: [],
    createdAt: new Date(2024, 5, 10 + i).toISOString(),
    updatedAt: new Date(2024, 5, 11 + i).toISOString(),
    createdBy: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`,
    updatedBy: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`
  })),
  
  // ========== CHAMADOS RESOLVIDOS (8 chamados) ==========
  
  {
    id: 'chamado-026',
    clienteId: 'cliente-004', // Getan Senador Canedo
    suiteId: 'suite-004-03',
    equipamentoId: 'equip-045',
    titulo: 'Painel de iluminação travado',
    descricao: 'Painel da suíte 106 não responde a nenhum comando de iluminação. Tela permanece congelada na última configuração.',
    categoria: 'hardware',
    prioridade: 'media',
    nomeContato: 'Antônio Canedo',
    telefoneContato: '(62) 94321-0987',
    status: 'resolvido',
    abertoPor: 'user-ecxus-004',
    atribuidoPara: 'user-ecxus-004',
    dataAbertura: '2024-07-11T10:20:00Z',
    dataAtribuicao: '2024-07-11T10:20:00Z',
    dataInicio: '2024-07-11T14:30:00Z',
    dataResolucao: '2024-07-11T16:15:00Z',
    historico: [],
    createdAt: '2024-07-11T10:20:00Z',
    updatedAt: '2024-07-11T16:15:00Z',
    createdBy: 'user-ecxus-004',
    updatedBy: 'user-ecxus-004'
  },
  
  // Mais 7 chamados resolvidos (resumidos)
  ...Array.from({ length: 7 }, (_, i) => ({
    id: `chamado-${String(i + 27).padStart(3, '0')}`,
    clienteId: ['cliente-001', 'cliente-003', 'cliente-006', 'cliente-007', 'cliente-008', 'cliente-009', 'cliente-010'][i],
    suiteId: i % 2 === 0 ? `suite-${String((i % 10) + 1).padStart(3, '0')}-${String((i % 15) + 1).padStart(2, '0')}` : undefined,
    titulo: `Problema resolvido - Aguardando confirmação ${i + 1}`,
    descricao: 'Problema técnico resolvido, aguardando confirmação do cliente para fechamento.',
    categoria: i % 2 === 0 ? 'hardware' : 'software',
    prioridade: ['media', 'alta', 'baixa'][i % 3],
    nomeContato: `Contato Resolvido ${i + 1}`,
    telefoneContato: `(62) 9${String(i + 2000).substring(1)}`,
    status: 'resolvido' as const,
    abertoPor: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`,
    atribuidoPara: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`,
    dataAbertura: new Date(2024, 6, 8 + i).toISOString(),
    dataResolucao: new Date(2024, 6, 9 + i).toISOString(),
    historico: [],
    createdAt: new Date(2024, 6, 8 + i).toISOString(),
    updatedAt: new Date(2024, 6, 9 + i).toISOString(),
    createdBy: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`,
    updatedBy: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`
  })),
  
  // ========== CHAMADOS EM ANDAMENTO (5 chamados) ==========
  
  {
    id: 'chamado-034',
    clienteId: 'cliente-001', // Getan Veracruz
    suiteId: 'suite-001-03',
    equipamentoId: 'equip-023',
    titulo: 'Hidromassagem não liga',
    descricao: 'Sistema de hidromassagem da suíte 103 não está funcionando. Painel mostra erro E04.',
    categoria: 'hardware',
    prioridade: 'media',
    nomeContato: 'Roberto Getan',
    telefoneContato: '(62) 98765-4321',
    status: 'em_andamento',
    abertoPor: 'user-ecxus-005',
    atribuidoPara: 'user-ecxus-005',
    dataAbertura: '2024-07-12T16:45:00Z',
    dataAtribuicao: '2024-07-12T16:45:00Z',
    dataInicio: '2024-07-13T08:30:00Z',
    historico: [],
    createdAt: '2024-07-12T16:45:00Z',
    updatedAt: '2024-07-13T08:30:00Z',
    createdBy: 'user-ecxus-005',
    updatedBy: 'user-ecxus-005'
  },
  
  // Mais 4 chamados em andamento (resumidos)
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `chamado-${String(i + 35).padStart(3, '0')}`,
    clienteId: ['cliente-002', 'cliente-005', 'cliente-008', 'cliente-010'][i],
    suiteId: i % 2 === 0 ? `suite-${String((i % 10) + 1).padStart(3, '0')}-${String((i % 8) + 1).padStart(2, '0')}` : undefined,
    titulo: `Trabalho em andamento ${i + 1}`,
    descricao: 'Técnico trabalhando na resolução do problema.',
    categoria: i % 2 === 0 ? 'hardware' : 'software',
    prioridade: ['media', 'alta', 'baixa', 'critica'][i],
    nomeContato: `Contato Andamento ${i + 1}`,
    telefoneContato: `(62) 9${String(i + 3000).substring(1)}`,
    status: 'em_andamento' as const,
    abertoPor: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`,
    atribuidoPara: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`,
    dataAbertura: new Date(2024, 6, 12 + i).toISOString(),
    dataInicio: new Date(2024, 6, 13 + i).toISOString(),
    historico: [],
    createdAt: new Date(2024, 6, 12 + i).toISOString(),
    updatedAt: new Date(2024, 6, 13 + i).toISOString(),
    createdBy: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`,
    updatedBy: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`
  })),
  
  // ========== CHAMADOS ATRIBUÍDOS (4 chamados) ==========
  
  {
    id: 'chamado-040',
    clienteId: 'cliente-006', // Coliseum Premium
    suiteId: 'suite-006-12',
    titulo: 'Painel touchscreen não responde',
    descricao: 'Tela do painel principal não está respondendo ao toque em algumas áreas.',
    categoria: 'hardware',
    prioridade: 'media',
    nomeContato: 'Fernanda Premium',
    telefoneContato: '(62) 91098-7654',
    status: 'atribuido',
    abertoPor: 'user-ecxus-001',
    atribuidoPara: 'user-ecxus-004',
    dataAbertura: '2024-07-13T08:45:00Z',
    dataAtribuicao: '2024-07-13T09:30:00Z',
    historico: [],
    createdAt: '2024-07-13T08:45:00Z',
    updatedAt: '2024-07-13T09:30:00Z',
    createdBy: 'user-ecxus-001',
    updatedBy: 'user-ecxus-001'
  },
  
  // Mais 3 chamados atribuídos (resumidos)
  ...Array.from({ length: 3 }, (_, i) => ({
    id: `chamado-${String(i + 41).padStart(3, '0')}`,
    clienteId: ['cliente-003', 'cliente-004', 'cliente-007'][i],
    titulo: `Chamado atribuído ${i + 1}`,
    descricao: 'Chamado designado para técnico, aguardando início do atendimento.',
    categoria: i % 2 === 0 ? 'hardware' : 'software',
    prioridade: ['alta', 'media', 'baixa'][i],
    nomeContato: `Contato Atribuído ${i + 1}`,
    telefoneContato: `(62) 9${String(i + 4000).substring(1)}`,
    status: 'atribuido' as const,
    abertoPor: `user-ecxus-${String((i % 2) + 1).padStart(3, '0')}`,
    atribuidoPara: `user-ecxus-${String((i % 2) + 3).padStart(3, '0')}`,
    dataAbertura: new Date(2024, 6, 13 + i).toISOString(),
    dataAtribuicao: new Date(2024, 6, 13 + i, i + 1).toISOString(),
    historico: [],
    createdAt: new Date(2024, 6, 13 + i).toISOString(),
    updatedAt: new Date(2024, 6, 13 + i, i + 1).toISOString(),
    createdBy: `user-ecxus-${String((i % 2) + 1).padStart(3, '0')}`,
    updatedBy: `user-ecxus-${String((i % 2) + 1).padStart(3, '0')}`
  })),
  
  // ========== CHAMADOS ABERTOS (8 chamados) ==========
  
  {
    id: 'chamado-045',
    clienteId: 'cliente-002', // Getan Novo Mundo
    suiteId: 'suite-002-09',
    equipamentoId: 'equip-067',
    titulo: 'Erro E12 no painel de ar-condicionado',
    descricao: 'Painel apresenta erro E12 constantemente e não consegue controlar a temperatura do ambiente.',
    categoria: 'hardware',
    prioridade: 'alta',
    nomeContato: 'Marcia Sousa',
    telefoneContato: '(62) 99887-6655',
    status: 'aberto',
    abertoPor: 'user-ecxus-002',
    dataAbertura: '2024-07-13T11:30:00Z',
    historico: [],
    createdAt: '2024-07-13T11:30:00Z',
    updatedAt: '2024-07-13T11:30:00Z',
    createdBy: 'user-ecxus-002',
    updatedBy: 'user-ecxus-002'
  },
  
  {
    id: 'chamado-046',
    clienteId: 'cliente-008', // Hotel Executivo Centro
    titulo: 'Lentidão no sistema',
    descricao: 'Sistema de automação está com resposta muito lenta. Comandos demoram mais de 30 segundos para serem executados.',
    categoria: 'software',
    prioridade: 'media',
    nomeContato: 'Pedro Executivo',
    telefoneContato: '(62) 95432-1098',
    status: 'aberto',
    abertoPor: 'user-ecxus-004',
    dataAbertura: '2024-07-13T12:00:00Z',
    historico: [],
    createdAt: '2024-07-13T12:00:00Z',
    updatedAt: '2024-07-13T12:00:00Z',
    createdBy: 'user-ecxus-004',
    updatedBy: 'user-ecxus-004'
  },
  
  {
    id: 'chamado-047',
    clienteId: 'cliente-005', // Motel Coliseum
    suiteId: 'suite-005-15',
    titulo: 'Ventilador de teto não funciona',
    descricao: 'Ventilador de teto da suíte 115 não está funcionando via painel de controle, mas funciona no interruptor manual.',
    categoria: 'hardware',
    prioridade: 'baixa',
    nomeContato: 'Francisco Oliveira',
    telefoneContato: '(62) 97654-3210',
    status: 'aberto',
    abertoPor: 'user-ecxus-003',
    dataAbertura: '2024-07-13T13:15:00Z',
    historico: [],
    createdAt: '2024-07-13T13:15:00Z',
    updatedAt: '2024-07-13T13:15:00Z',
    createdBy: 'user-ecxus-003',
    updatedBy: 'user-ecxus-003'
  },
  
  {
    id: 'chamado-048',
    clienteId: 'cliente-007', // Passion Setor Oeste
    titulo: 'Treinamento para novos funcionários',
    descricao: 'Solicitação de treinamento para 2 novos recepcionistas sobre o uso dos painéis de controle.',
    categoria: 'software',
    prioridade: 'baixa',
    nomeContato: 'Juliana Passion',
    telefoneContato: '(62) 96543-2109',
    status: 'aberto',
    abertoPor: 'user-ecxus-001',
    dataAbertura: '2024-07-13T14:30:00Z',
    historico: [],
    createdAt: '2024-07-13T14:30:00Z',
    updatedAt: '2024-07-13T14:30:00Z',
    createdBy: 'user-ecxus-001',
    updatedBy: 'user-ecxus-001'
  },
  
  {
    id: 'chamado-049',
    clienteId: 'cliente-010', // Villa Romance
    suiteId: 'suite-010-04',
    equipamentoId: 'equip-047',
    titulo: 'Som ambiente com ruído',
    descricao: 'Sistema de som ambiente apresenta ruído constante em todas as configurações de volume.',
    categoria: 'hardware',
    prioridade: 'media',
    nomeContato: 'Carlos Romance',
    telefoneContato: '(62) 92109-8765',
    emailContato: 'carlos@villaromance.com.br',
    status: 'aberto',
    abertoPor: 'user-ecxus-005',
    dataAbertura: '2024-07-13T15:45:00Z',
    historico: [],
    createdAt: '2024-07-13T15:45:00Z',
    updatedAt: '2024-07-13T15:45:00Z',
    createdBy: 'user-ecxus-005',
    updatedBy: 'user-ecxus-005'
  },
  
  {
    id: 'chamado-050',
    clienteId: 'cliente-009', // Motel Dreams
    titulo: 'Backup de configurações',
    descricao: 'Cliente solicita backup completo de todas as configurações dos painéis para segurança.',
    categoria: 'software',
    prioridade: 'baixa',
    nomeContato: 'Sandra Dreams',
    telefoneContato: '(62) 93210-9876',
    status: 'aberto',
    abertoPor: 'user-ecxus-002',
    dataAbertura: '2024-07-13T16:20:00Z',
    historico: [],
    createdAt: '2024-07-13T16:20:00Z',
    updatedAt: '2024-07-13T16:20:00Z',
    createdBy: 'user-ecxus-002',
    updatedBy: 'user-ecxus-002'
  },

  // Mais 2 chamados abertos (resumidos)
  ...Array.from({ length: 2 }, (_, i) => ({
    id: `chamado-${String(i + 51).padStart(3, '0')}`,
    clienteId: ['cliente-001', 'cliente-004'][i],
    titulo: `Novo chamado ${i + 1}`,
    descricao: 'Chamado recém-aberto aguardando análise e atribuição.',
    categoria: i % 2 === 0 ? 'hardware' : 'software',
    prioridade: ['critica', 'alta'][i],
    nomeContato: `Contato Novo ${i + 1}`,
    telefoneContato: `(62) 9${String(i + 5000).substring(1)}`,
    status: 'aberto' as const,
    abertoPor: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`,
    dataAbertura: new Date(2024, 6, 13, 17 + i).toISOString(),
    historico: [],
    createdAt: new Date(2024, 6, 13, 17 + i).toISOString(),
    updatedAt: new Date(2024, 6, 13, 17 + i).toISOString(),
    createdBy: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`,
    updatedBy: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`
  }))
]

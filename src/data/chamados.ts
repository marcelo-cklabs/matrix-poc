import { Chamado } from '../types'

export const chamados: Chamado[] = [
  // ========== CHAMADOS FECHADOS (25 chamados) ==========
  
  {
    id: 'chamado-001',
    clienteId: 'cliente-001', // Getan Veracruz
    suiteId: 'suite-001-05',
    equipamentoId: 'equip-015',
    titulo: 'Painel Rio 2 Slim não responde ao comando "Uso"',
    descricao: 'Cliente relata que o painel da suíte 105 (MAC: 00-04-A3-A7-1C-88) não está mudando o estado para "Uso" quando solicitado pelo Automo. LED do painel aceso normalmente, mas não há resposta TCP. IP do equipamento: 192.168.1.105',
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
    titulo: 'Automo Energy timeout ao comunicar com Central',
    descricao: 'Sistema Automo Energy apresentando erro "TCP Timeout" ao tentar comunicar com a Central de Automação. Todas as suítes não conseguem alterar estado. Log do Automo Energy mostra erro na porta 8080. IP da Central: 192.168.1.100',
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
    clienteId: 'cliente-003', // Getan Aparecida
    suiteId: 'suite-003-02',
    equipamentoId: 'equip-032',
    titulo: 'Erro no Automo ao lançar venda para suíte em uso',
    descricao: 'Sistema Automo exibindo mensagem "Erro ao processar venda - Suíte já em uso" ao tentar lançar consumo na suíte 102. Suíte está corretamente em estado "Uso" mas sistema não permite lançamentos. Painel Mobee funcionando normalmente.',
    categoria: 'software',
    prioridade: 'alta',
    nomeContato: 'Carlos Aparecida',
    telefoneContato: '(62) 99123-4567',
    status: 'fechado',
    abertoPor: 'user-ecxus-001',
    atribuidoPara: 'user-ecxus-004',
    dataAbertura: '2024-06-22T16:20:00Z',
    dataAtribuicao: '2024-06-22T16:25:00Z',
    dataInicio: '2024-06-22T17:00:00Z',
    dataResolucao: '2024-06-23T09:15:00Z',
    dataFechamento: '2024-06-23T09:30:00Z',
    tempoResolucao: 1030, // 17h10min
    historico: [],
    createdAt: '2024-06-22T16:20:00Z',
    updatedAt: '2024-06-23T09:30:00Z',
    createdBy: 'user-ecxus-001',
    updatedBy: 'user-ecxus-004'
  },
  
  {
    id: 'chamado-004',
    clienteId: 'cliente-005', // Motel Coliseum
    suiteId: 'suite-005-08',
    equipamentoId: 'equip-089',
    titulo: 'Painel Mobee com tela piscando',
    descricao: 'Painel Mobee da suíte 208 apresentando tela com brilho piscando constantemente. Touch screen funciona normalmente, mas display está com defeito visual. Cliente reclama do incômodo luminoso.',
    categoria: 'hardware',
    prioridade: 'media',
    nomeContato: 'Anderson Coliseum',
    telefoneContato: '(62) 98777-5544',
    status: 'fechado',
    abertoPor: 'user-ecxus-002',
    atribuidoPara: 'user-ecxus-005',
    dataAbertura: '2024-06-25T11:45:00Z',
    dataAtribuicao: '2024-06-25T12:00:00Z',
    dataInicio: '2024-06-25T14:30:00Z',
    dataResolucao: '2024-06-26T10:20:00Z',
    dataFechamento: '2024-06-26T10:30:00Z',
    tempoResolucao: 1365, // 22h45min
    historico: [],
    createdAt: '2024-06-25T11:45:00Z',
    updatedAt: '2024-06-26T10:30:00Z',
    createdBy: 'user-ecxus-002',
    updatedBy: 'user-ecxus-005'
  },
  
  {
    id: 'chamado-005',
    clienteId: 'cliente-007', // Passion Setor Oeste
    titulo: 'Falha na sincronização entre Automo e Automo Energy',
    descricao: 'Sistema Automo mostra suítes como "Livre" mas Automo Energy mantém estado "Limpeza" nos painéis. Dessincronização afetando 6 suítes. Necessário verificar comunicação entre sistemas.',
    categoria: 'software',
    prioridade: 'alta',
    nomeContato: 'Patricia Passion',
    telefoneContato: '(62) 97654-3210',
    status: 'fechado',
    abertoPor: 'user-ecxus-003',
    atribuidoPara: 'user-ecxus-001',
    dataAbertura: '2024-06-28T09:15:00Z',
    dataAtribuicao: '2024-06-28T09:20:00Z',
    dataInicio: '2024-06-28T10:45:00Z',
    dataResolucao: '2024-06-28T15:30:00Z',
    dataFechamento: '2024-06-28T15:45:00Z',
    tempoResolucao: 390, // 6h30min
    historico: [],
    createdAt: '2024-06-28T09:15:00Z',
    updatedAt: '2024-06-28T15:45:00Z',
    createdBy: 'user-ecxus-003',
    updatedBy: 'user-ecxus-001'
  },
  
  // Adicionando 20 chamados fechados mais resumidos para completar os 25
  {
    id: 'chamado-006',
    clienteId: 'cliente-001',
    suiteId: 'suite-001-03',
    equipamentoId: 'equip-013',
    titulo: 'Atualização firmware Rio 2 Slim concluída',
    descricao: 'Atualização de firmware da versão V8 para V9 realizada com sucesso.',
    categoria: 'hardware',
    prioridade: 'media',
    nomeContato: 'Roberto Getan',
    telefoneContato: '(62) 98765-4321',
    status: 'fechado',
    abertoPor: 'user-ecxus-003',
    atribuidoPara: 'user-ecxus-003',
    dataAbertura: '2024-06-10T09:00:00Z',
    dataAtribuicao: '2024-06-10T09:05:00Z',
    dataInicio: '2024-06-10T09:30:00Z',
    dataResolucao: '2024-06-10T11:15:00Z',
    dataFechamento: '2024-06-10T11:20:00Z',
    tempoResolucao: 140,
    historico: [],
    createdAt: '2024-06-10T09:00:00Z',
    updatedAt: '2024-06-10T11:20:00Z',
    createdBy: 'user-ecxus-003',
    updatedBy: 'user-ecxus-003'
  },
  
  {
    id: 'chamado-007',
    clienteId: 'cliente-002',
    titulo: 'Configuração backup automático Automo',
    descricao: 'Implementação de rotina de backup automático diário configurada.',
    categoria: 'software',
    prioridade: 'baixa',
    nomeContato: 'Marcia Sousa',
    telefoneContato: '(62) 99887-6655',
    status: 'fechado',
    abertoPor: 'user-ecxus-001',
    atribuidoPara: 'user-ecxus-001',
    dataAbertura: '2024-06-12T14:00:00Z',
    dataAtribuicao: '2024-06-12T14:05:00Z',
    dataInicio: '2024-06-12T14:30:00Z',
    dataResolucao: '2024-06-12T16:45:00Z',
    dataFechamento: '2024-06-12T16:50:00Z',
    tempoResolucao: 170,
    historico: [],
    createdAt: '2024-06-12T14:00:00Z',
    updatedAt: '2024-06-12T16:50:00Z',
    createdBy: 'user-ecxus-001',
    updatedBy: 'user-ecxus-001'
  },
  
  // Continuando com mais 18 chamados fechados (resumidos)
  ...Array.from({ length: 18 }, (_, i) => ({
    id: `chamado-${String(i + 8).padStart(3, '0')}`,
    clienteId: ['cliente-003', 'cliente-004', 'cliente-005', 'cliente-006', 'cliente-007', 'cliente-008', 'cliente-009', 'cliente-010'][i % 8],
    suiteId: i % 3 === 0 ? `suite-${String((i % 8) + 1).padStart(3, '0')}-${String((i % 10) + 1).padStart(2, '0')}` : undefined,
    equipamentoId: i % 2 === 0 ? `equip-${String((i % 100) + 50).padStart(3, '0')}` : undefined,
    titulo: [
      'Troca de painel Mobee defeituoso',
      'Configuração IP estático em equipamento',
      'Limpeza preventiva Central automação',
      'Ajuste configuração Automo Energy',
      'Correção erro módulo financeiro',
      'Instalação novo firmware Mobee',
      'Reparo cabo RS485 suíte',
      'Otimização banco dados Automo'
    ][i % 8],
    descricao: 'Chamado de manutenção preventiva e correções realizadas com sucesso.',
    categoria: (i % 2 === 0 ? 'hardware' : 'software') as 'hardware' | 'software',
    prioridade: (['baixa', 'media'][i % 2]) as 'baixa' | 'media',
    nomeContato: [
      'Roberto Getan', 'Marcia Sousa', 'Carlos Aparecida', 'José Canedo',
      'Anderson Coliseum', 'Lucia Premium', 'Patricia Passion', 'Fernando Executivo'
    ][i % 8],
    telefoneContato: `(62) 9${String(8000 + i).substring(1)}`,
    status: 'fechado' as const,
    abertoPor: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`,
    atribuidoPara: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`,
    dataAbertura: new Date(2024, 5, i + 1, 9).toISOString(),
    dataAtribuicao: new Date(2024, 5, i + 1, 9, 15).toISOString(),
    dataInicio: new Date(2024, 5, i + 1, 10).toISOString(),
    dataResolucao: new Date(2024, 5, i + 1, 12 + (i % 3)).toISOString(),
    dataFechamento: new Date(2024, 5, i + 1, 12 + (i % 3), 15).toISOString(),
    tempoResolucao: 180 + (i * 15),
    historico: [],
    createdAt: new Date(2024, 5, i + 1, 9).toISOString(),
    updatedAt: new Date(2024, 5, i + 1, 12 + (i % 3), 15).toISOString(),
    createdBy: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`,
    updatedBy: `user-ecxus-${String((i % 5) + 1).padStart(3, '0')}`
  })),

  // ========== CHAMADOS EM ANDAMENTO (5 chamados) ==========
  
  {
    id: 'chamado-046',
    clienteId: 'cliente-008', // Hotel Executivo Centro
    suiteId: 'suite-008-12',
    equipamentoId: 'equip-156',
    titulo: 'Rio 2 Slim não libera energia após comando "Uso"',
    descricao: 'Painel Rio 2 Slim (MAC: 00-04-A3-B2-4F-91) da suíte 212 recebe comando para estado "Uso" via Automo Energy mas não está liberando energia elétrica. Apenas iluminação permanece ativa. IP: 192.168.1.212',
    categoria: 'hardware',
    prioridade: 'alta',
    nomeContato: 'Fernando Executivo',
    telefoneContato: '(62) 96543-2109',
    emailContato: 'fernando@executivocentro.com.br',
    status: 'em_andamento',
    abertoPor: 'user-ecxus-002',
    atribuidoPara: 'user-ecxus-004',
    dataAbertura: '2024-07-12T10:30:00Z',
    dataAtribuicao: '2024-07-12T10:35:00Z',
    dataInicio: '2024-07-12T11:15:00Z',
    historico: [],
    createdAt: '2024-07-12T10:30:00Z',
    updatedAt: '2024-07-12T11:15:00Z',
    createdBy: 'user-ecxus-002',
    updatedBy: 'user-ecxus-004'
  },
  
  {
    id: 'chamado-047',
    clienteId: 'cliente-001', // Getan Veracruz
    titulo: 'Automo exibindo "Erro de conexão com banco de dados"',
    descricao: 'Sistema Automo apresentando mensagens de erro intermitentes ao acessar módulo financeiro. Erro: "Timeout na conexão com banco de dados". Afeta relatórios e lançamentos financeiros.',
    categoria: 'software',
    prioridade: 'critica',
    nomeContato: 'Roberto Getan',
    telefoneContato: '(62) 98765-4321',
    status: 'em_andamento',
    abertoPor: 'user-ecxus-001',
    atribuidoPara: 'user-ecxus-003',
    dataAbertura: '2024-07-12T14:45:00Z',
    dataAtribuicao: '2024-07-12T14:50:00Z',
    dataInicio: '2024-07-12T15:30:00Z',
    historico: [],
    createdAt: '2024-07-12T14:45:00Z',
    updatedAt: '2024-07-12T15:30:00Z',
    createdBy: 'user-ecxus-001',
    updatedBy: 'user-ecxus-003'
  },
  
  {
    id: 'chamado-048',
    clienteId: 'cliente-006', // Coliseum Premium
    suiteId: 'suite-006-04',
    equipamentoId: 'equip-124',
    titulo: 'Mobee Android não responde a comandos TCP',
    descricao: 'Painel Mobee Android da suíte 304 não está respondendo a comandos TCP enviados pelo Automo Energy. Ping para IP 192.168.1.304 retorna timeout. Painel liga normalmente mas sem comunicação.',
    categoria: 'hardware',
    prioridade: 'media',
    nomeContato: 'Lucia Premium',
    telefoneContato: '(62) 95432-1987',
    status: 'em_andamento',
    abertoPor: 'user-ecxus-005',
    atribuidoPara: 'user-ecxus-002',
    dataAbertura: '2024-07-13T08:20:00Z',
    dataAtribuicao: '2024-07-13T08:25:00Z',
    dataInicio: '2024-07-13T09:40:00Z',
    historico: [],
    createdAt: '2024-07-13T08:20:00Z',
    updatedAt: '2024-07-13T09:40:00Z',
    createdBy: 'user-ecxus-005',
    updatedBy: 'user-ecxus-002'
  },
  
  {
    id: 'chamado-049',
    clienteId: 'cliente-004', // Getan Senador Canedo
    titulo: 'Erro ao trocar estado de múltiplas suítes simultaneamente',
    descricao: 'Automo apresenta erro "Operação não permitida" ao tentar alterar estado de mais de 3 suítes simultaneamente. Log do Automo Energy mostra sobrecarga de requisições TCP na porta 8080.',
    categoria: 'software',
    prioridade: 'media',
    nomeContato: 'José Canedo',
    telefoneContato: '(62) 94321-8765',
    status: 'em_andamento',
    abertoPor: 'user-ecxus-004',
    atribuidoPara: 'user-ecxus-001',
    dataAbertura: '2024-07-13T13:10:00Z',
    dataAtribuicao: '2024-07-13T13:15:00Z',
    dataInicio: '2024-07-13T14:00:00Z',
    historico: [],
    createdAt: '2024-07-13T13:10:00Z',
    updatedAt: '2024-07-13T14:00:00Z',
    createdBy: 'user-ecxus-004',
    updatedBy: 'user-ecxus-001'
  },
  
  {
    id: 'chamado-050',
    clienteId: 'cliente-009', // Motel Dreams
    suiteId: 'suite-009-03',
    equipamentoId: 'equip-178',
    titulo: 'Central não envia comandos para painel específico',
    descricao: 'Central de Automação não consegue enviar comandos para painel da suíte 203 (IP: 192.168.1.203). Outros painéis funcionam normalmente. Possível problema de roteamento interno ou conflito de IP.',
    categoria: 'hardware',
    prioridade: 'alta',
    nomeContato: 'Sandra Dreams',
    telefoneContato: '(62) 93210-9876',
    status: 'em_andamento',
    abertoPor: 'user-ecxus-002',
    atribuidoPara: 'user-ecxus-005',
    dataAbertura: '2024-07-13T16:20:00Z',
    dataAtribuicao: '2024-07-13T16:25:00Z',
    dataInicio: '2024-07-13T17:00:00Z',
    historico: [],
    createdAt: '2024-07-13T16:20:00Z',
    updatedAt: '2024-07-13T17:00:00Z',
    createdBy: 'user-ecxus-002',
    updatedBy: 'user-ecxus-005'
  },

  // ========== CHAMADOS ABERTOS (8 chamados) ==========
  
  {
    id: 'chamado-051',
    clienteId: 'cliente-002', // Getan Novo Mundo
    suiteId: 'suite-002-07',
    equipamentoId: 'equip-067',
    titulo: 'Painel Mobee com botões não responsivos',
    descricao: 'Painel Mobee da suíte 207 apresenta botões físicos sem resposta ao toque. Tela touch funciona normalmente, mas botões laterais não executam ações. Cliente precisa usar apenas touch screen.',
    categoria: 'hardware',
    prioridade: 'media',
    nomeContato: 'Marcia Sousa',
    telefoneContato: '(62) 99887-6655',
    status: 'aberto',
    abertoPor: 'user-ecxus-003',
    dataAbertura: '2024-07-13T17:30:00Z',
    historico: [],
    createdAt: '2024-07-13T17:30:00Z',
    updatedAt: '2024-07-13T17:30:00Z',
    createdBy: 'user-ecxus-003',
    updatedBy: 'user-ecxus-003'
  },
  
  {
    id: 'chamado-052',
    clienteId: 'cliente-010', // Villa Romance
    titulo: 'Automo Energy perdendo conexão com Central periodicamente',
    descricao: 'Automo Energy apresenta desconexões intermitentes com a Central (IP: 192.168.1.100) aproximadamente a cada 2 horas. Reconecta automaticamente após 30 segundos, mas causa instabilidade nos comandos.',
    categoria: 'software',
    prioridade: 'alta',
    nomeContato: 'Ricardo Villa',
    telefoneContato: '(62) 92109-8765',
    emailContato: 'ricardo@villaromance.com.br',
    status: 'aberto',
    abertoPor: 'user-ecxus-001',
    dataAbertura: '2024-07-14T09:15:00Z',
    historico: [],
    createdAt: '2024-07-14T09:15:00Z',
    updatedAt: '2024-07-14T09:15:00Z',
    createdBy: 'user-ecxus-001',
    updatedBy: 'user-ecxus-001'
  },
  
  {
    id: 'chamado-053',
    clienteId: 'cliente-003', // Getan Aparecida  
    suiteId: 'suite-003-05',
    equipamentoId: 'equip-098',
    titulo: 'Rio 2 Slim não alterna para estado "Limpeza"',
    descricao: 'Painel Rio 2 Slim da suíte 205 não consegue alterar para estado "Limpeza". Permanece em "Livre" mesmo após comando do Automo. MAC: 00-04-A3-C1-7E-33, IP: 192.168.1.205',
    categoria: 'hardware',
    prioridade: 'media',
    nomeContato: 'Carlos Aparecida',
    telefoneContato: '(62) 99123-4567',
    status: 'aberto',
    abertoPor: 'user-ecxus-004',
    dataAbertura: '2024-07-14T10:45:00Z',
    historico: [],
    createdAt: '2024-07-14T10:45:00Z',
    updatedAt: '2024-07-14T10:45:00Z',
    createdBy: 'user-ecxus-004',
    updatedBy: 'user-ecxus-004'
  },
  
  {
    id: 'chamado-054',
    clienteId: 'cliente-005', // Motel Coliseum
    titulo: 'Erro no módulo de estoque do Automo',
    descricao: 'Sistema Automo apresentando erro "Violação de integridade" ao tentar atualizar estoque de produtos de limpeza. Operação trava e impede lançamentos de consumo relacionados.',
    categoria: 'software',
    prioridade: 'baixa',
    nomeContato: 'Anderson Coliseum',
    telefoneContato: '(62) 98777-5544',
    status: 'aberto',
    abertoPor: 'user-ecxus-002',
    dataAbertura: '2024-07-14T11:20:00Z',
    historico: [],
    createdAt: '2024-07-14T11:20:00Z',
    updatedAt: '2024-07-14T11:20:00Z',
    createdBy: 'user-ecxus-002',
    updatedBy: 'user-ecxus-002'
  },
  
  {
    id: 'chamado-055',
    clienteId: 'cliente-007', // Passion Setor Oeste
    suiteId: 'suite-007-09',
    equipamentoId: 'equip-145',
    titulo: 'Mobee 485 com comunicação RS485 instável',
    descricao: 'Painel Mobee 485 da suíte 309 apresenta comunicação RS485 intermitente. Comandos funcionam esporadicamente, necessário enviar múltiplas vezes. Possível problema no cabo ou interface.',
    categoria: 'hardware',
    prioridade: 'media',
    nomeContato: 'Patricia Passion',
    telefoneContato: '(62) 97654-3210',
    status: 'aberto',
    abertoPor: 'user-ecxus-005',
    dataAbertura: '2024-07-14T12:00:00Z',
    historico: [],
    createdAt: '2024-07-14T12:00:00Z',
    updatedAt: '2024-07-14T12:00:00Z',
    createdBy: 'user-ecxus-005',
    updatedBy: 'user-ecxus-005'
  },
  
  {
    id: 'chamado-056',
    clienteId: 'cliente-008', // Hotel Executivo Centro
    titulo: 'Backup automático do Automo falhando',
    descricao: 'Rotina de backup automático do sistema Automo apresentando falhas desde 10/07. Log mostra erro "Acesso negado ao diretório de backup". Dados não estão sendo preservados.',
    categoria: 'software',
    prioridade: 'alta',
    nomeContato: 'Fernando Executivo',
    telefoneContato: '(62) 96543-2109',
    status: 'aberto',
    abertoPor: 'user-ecxus-001',
    dataAbertura: '2024-07-14T13:30:00Z',
    historico: [],
    createdAt: '2024-07-14T13:30:00Z',
    updatedAt: '2024-07-14T13:30:00Z',
    createdBy: 'user-ecxus-001',
    updatedBy: 'user-ecxus-001'
  },
  
  {
    id: 'chamado-057',
    clienteId: 'cliente-004', // Getan Senador Canedo
    suiteId: 'suite-004-02',
    equipamentoId: 'equip-076',
    titulo: 'Central com firmware desatualizado causando instabilidade',
    descricao: 'Central de Automação operando com firmware RIO2S_V8_231205, versão anterior causa reinicializações espontâneas. Necessário agendar atualização para versão mais recente.',
    categoria: 'hardware',
    prioridade: 'media',
    nomeContato: 'José Canedo',
    telefoneContato: '(62) 94321-8765',
    status: 'aberto',
    abertoPor: 'user-ecxus-003',
    dataAbertura: '2024-07-14T14:15:00Z',
    historico: [],
    createdAt: '2024-07-14T14:15:00Z',
    updatedAt: '2024-07-14T14:15:00Z',
    createdBy: 'user-ecxus-003',
    updatedBy: 'user-ecxus-003'
  },
  
  {
    id: 'chamado-058',
    clienteId: 'cliente-009', // Motel Dreams
    titulo: 'Relatório financeiro do Automo com dados inconsistentes',
    descricao: 'Relatório de vendas apresenta divergência entre total de consumos lançados e valor final. Diferença de R$ 127,50 detectada na auditoria diária. Necessário verificar cálculos.',
    categoria: 'software',
    prioridade: 'baixa',
    nomeContato: 'Sandra Dreams',
    telefoneContato: '(62) 93210-9876',
    status: 'aberto',
    abertoPor: 'user-ecxus-004',
    dataAbertura: '2024-07-14T15:00:00Z',
    historico: [],
    createdAt: '2024-07-14T15:00:00Z',
    updatedAt: '2024-07-14T15:00:00Z',
    createdBy: 'user-ecxus-004',
    updatedBy: 'user-ecxus-004'
  }
]

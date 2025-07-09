# 🚀 **Plano de Implementação - Sistema Matrix**

## 📋 **Visão Geral**

Este documento detalha o plano de implementação para atualizar o Sistema Matrix da estrutura atual (Cliente → Estabelecimento) para a nova estrutura (Grupo Empresarial → Unidade Operacional → Suíte → Equipamento).

### **🎯 Objetivos:**
- Migrar de `Cliente` para `Grupo Empresarial`
- Substituir `Estabelecimento` por `Unidade Operacional`
- Implementar sistema de endereços normalizado
- Adicionar controle de acesso granular
- Manter compatibilidade durante a transição

---

## 🔄 **Estratégia de Migração**

### **Abordagem: Migração Gradual**
1. **Fase 1**: Frontend (Interface e Tipos)
2. **Fase 2**: Backend (Banco e APIs)
3. **Fase 3**: Migração de Dados
4. **Fase 4**: Testes e Ajustes Finais

---

# 🎨 **FASE 1: FRONTEND**

## 📝 **1.1 Atualização dos Tipos TypeScript**

### **Arquivo: `src/types/index.ts`**

```typescript
// ===== NOVOS TIPOS =====

export interface GrupoEmpresarial {
  id: string;
  razaoSocial: string;
  nomeFantasia: string;
  cnpjSede: string;
  telefonePrincipal: string;
  emailPrincipal: string;
  site?: string;
  observacoes?: string;
  ativo: boolean;
  unidadesOperacionais: UnidadeOperacional[];
  // Campos de auditoria
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface UnidadeOperacional {
  id: string;
  grupoEmpresarialId: string;
  razaoSocial?: string;
  nomeFantasia: string;
  cnpj?: string;
  inscricaoEstadual?: string;
  inscricaoMunicipal?: string;
  telefone?: string;
  whatsapp?: string;
  email?: string;
  observacoes?: string;
  ativo: boolean;
  enderecos: Endereco[];
  suites: Suite[];
  equipamentos: Equipamento[];
  // Campos de auditoria
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export interface Endereco {
  id: string;
  unidadeOperacionalId: string;
  tipoEndereco: 'sede' | 'comercial' | 'entrega' | 'cobranca';
  logradouro: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cep: string;
  cidadeId: string;
  estadoId: string;
  paisId: string;
  enderecoPrincipal: boolean;
  // Referências para exibição
  cidade?: Cidade;
  estado?: Estado;
  pais?: Pais;
  // Campos de auditoria
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

// ===== ENTIDADES GEOGRÁFICAS =====

export interface Pais {
  id: string;
  nome: string;
  codigo: string;
}

export interface Estado {
  id: string;
  nome: string;
  sigla: string;
  paisId: string;
}

export interface Cidade {
  id: string;
  nome: string;
  estadoId: string;
  paisId: string;
}

// ===== CONTROLE DE ACESSO =====

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  ativo: boolean;
  ultimoLogin?: string;
  permissoes: PermissaoUsuario[];
}

export interface PermissaoUsuario {
  id: string;
  usuarioId: string;
  grupoEmpresarialId?: string; // null = acesso total
  unidadeOperacionalId?: string; // null = acesso ao grupo todo
  nivelAcesso: 'proprietario' | 'administrador' | 'operador' | 'leitor';
  ativo: boolean;
}

// ===== ATUALIZAÇÃO DOS TIPOS EXISTENTES =====

export interface Suite {
  id: string;
  unidadeOperacionalId: string; // MUDANÇA: era unidadeId
  categoriaSuiteId: string;
  numero: string;
  descricao?: string;
  ativo: boolean;
  equipamentos: Equipamento[];
  categoria?: CategoriaSuite;
}

export interface CategoriaSuite {
  id: string;
  nome: string;
  descricao: string;
  unidadeOperacionalId?: string; // null para categorias globais
  categoriaGlobal: boolean;
}

export interface Equipamento {
  id: string;
  codigo: string;
  macAddress: string;
  unidadeOperacionalId: string; // MUDANÇA: obrigatório
  suiteId?: string; // null = equipamento livre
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
}

// ===== SISTEMA DE CHAMADOS =====

export interface Chamado {
  id: string;
  grupoEmpresarialId: string;
  unidadeOperacionalId: string;
  suiteId?: string; // null = chamado geral da unidade
  equipamentoId?: string; // null = não específico de equipamento
  titulo: string;
  descricao: string;
  categoria: 'software' | 'hardware';
  status: 'aberto' | 'atribuido' | 'em_andamento' | 'aguardando_cliente' | 'resolvido' | 'fechado';
  prioridade: 'baixa' | 'media' | 'alta' | 'critica'; // Definida apenas pela Ecxus
  dataAbertura: string;
  dataFechamento?: string;
  tempoResolucao?: number; // em minutos
  abertoPor: string; // ID do usuário que abriu
  atribuidoPara?: string; // ID do técnico responsável (Ecxus)
  // Campos de auditoria
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
  // Relacionamentos
  historico: HistoricoChamado[];
  grupo?: GrupoEmpresarial;
  unidade?: UnidadeOperacional;
  suite?: Suite;
  equipamento?: Equipamento;
  responsavel?: UsuarioEcxus;
}

export interface HistoricoChamado {
  id: string;
  chamadoId: string;
  usuarioId: string;
  statusAnterior?: string;
  statusNovo?: string;
  observacoes: string;
  dataHora: string;
  // Campos de auditoria
  createdAt: string;
  createdBy: string;
  // Relacionamentos
  usuario?: Usuario;
}

// ===== USUÁRIOS ESPECÍFICOS DO SUPORTE =====

export interface UsuarioEcxus {
  id: string;
  nome: string;
  email: string;
  perfil: 'gerente_suporte' | 'usuario_suporte';
  ativo: boolean;
  integracaoAD: boolean;
  ultimoLogin?: string;
  // Campos de auditoria
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

// ===== RELATÓRIOS E MÉTRICAS =====

export interface EstatisticasChamados {
  totalChamados: number;
  chamadosAbertos: number;
  chamadosEmAndamento: number;
  chamadosFechados: number;
  tempoMedioResolucao: number; // em horas
  chamadosPorCategoria: { categoria: string; quantidade: number }[];
  chamadosPorPrioridade: { prioridade: string; quantidade: number }[];
  equipamentosComRecorrencia: { equipamento: string; quantidade: number }[];
}

export interface RelatorioReincidencia {
  equipamentoId: string;
  codigoEquipamento: string;
  unidadeNome: string;
  totalChamados: number;
  ultimoChamado: string;
  categoriasMaisComuns: string[];
}

// ===== TIPOS PARA BACKWARDS COMPATIBILITY =====

/** @deprecated Use GrupoEmpresarial */
export type Cliente = GrupoEmpresarial;

/** @deprecated Use UnidadeOperacional */
export type Unidade = UnidadeOperacional;
```

---

# 📅 **CRONOGRAMA DE IMPLEMENTAÇÃO**

## **🗓️ Sprint 1 (5 dias) - Base Frontend**
- ✅ **Dia 1-2**: Atualizar tipos TypeScript
- ✅ **Dia 3**: Criar componentes de hierarquia e endereço
- ✅ **Dia 4**: Implementar página de grupos empresariais
- ✅ **Dia 5**: Criar formulários de cadastro

## **🗓️ Sprint 2 (5 dias) - Base Backend**
- 🔄 **Dia 1-2**: Criar novo schema SQLite
- 🔄 **Dia 3**: Implementar APIs de grupos e unidades
- 🔄 **Dia 4**: Criar API de geografia
- 🔄 **Dia 5**: Atualizar dashboard para nova estrutura

## **🗓️ Sprint 3 (4 dias) - Migração de Dados**
- 📋 **Dia 1**: Executar script de migração
- 📋 **Dia 2**: Verificar integridade dos dados
- 📋 **Dia 3**: Implementar APIs de compatibilidade
- 📋 **Dia 4**: Testes de integração

## **🗓️ Sprint 4 (3 dias) - Unidades Operacionais**
- 📋 **Dia 1**: Página de listagem de unidades
- 📋 **Dia 2**: Formulários de cadastro/edição
- 📋 **Dia 3**: Gestão de endereços

## **🗓️ Sprint 5 (4 dias) - Sistema de Permissões**
- 📋 **Dia 1-2**: Backend de usuários e permissões
- 📋 **Dia 3**: Frontend de gestão de usuários
- 📋 **Dia 4**: Middleware de autorização

## **🗓️ Sprint 6 (4 dias) - Sistema de Chamados**
- 📋 **Dia 1**: Backend de chamados e histórico
- 📋 **Dia 2**: Frontend de criação/listagem de chamados
- 📋 **Dia 3**: Sistema de atribuição e status
- 📋 **Dia 4**: Relatórios básicos de reincidência

## **🗓️ Sprint 7 (3 dias) - Ajustes e Testes**
- 📋 **Dia 1**: Atualizar equipamentos e associações
- 📋 **Dia 2**: Integração completa e testes
- 📋 **Dia 3**: Testes finais e documentação

---

# 🎯 **PRÓXIMOS PASSOS IMEDIATOS**

## **🚀 Para Começar a Implementação:**

1. **Aprovar esta estrutura** e cronograma
2. **Fazer backup** do banco atual
3. **Criar branch** `feature/nova-estrutura-v2`
4. **Iniciar Sprint 1** com atualização dos tipos

## **📋 Arquivos para Criar/Atualizar:**

### **Sprint 1 (Frontend):**
- `src/types/index.ts` ✏️ Atualizar
- `src/components/ui/hierarquia-selector.tsx` ➕ Criar
- `src/components/endereco/endereco-form.tsx` ➕ Criar
- `src/app/grupos-empresariais/page.tsx` ➕ Criar
- `src/app/grupos-empresariais/novo/page.tsx` ➕ Criar
- `src/hooks/useGruposEmpresariais.ts` ➕ Criar

### **Sprint 2 (Backend):**
- `matrix_sqlite_schema_v2.sql` ➕ Criar
- `src/app/api/grupos-empresariais/route.ts` ➕ Criar
- `src/app/api/unidades-operacionais/route.ts` ➕ Criar
- `src/app/api/geografia/*/route.ts` ➕ Criar
- `src/app/api/dashboard-v2/route.ts` ➕ Criar

### **Sprint 6 (Sistema de Chamados):**
- `src/app/api/chamados-v2/route.ts` ➕ Criar
- `src/app/api/chamados-v2/[id]/route.ts` ➕ Criar
- `src/app/api/chamados-v2/[id]/historico/route.ts` ➕ Criar
- `src/app/chamados/page.tsx` ➕ Criar
- `src/app/chamados/novo/page.tsx` ➕ Criar
- `src/app/chamados/[id]/page.tsx` ➕ Criar
- `src/components/chamados/chamado-form.tsx` ➕ Criar
- `src/components/chamados/historico-chamado.tsx` ➕ Criar
- `src/hooks/useChamados.ts` ➕ Criar

---

# 📚 **DOCUMENTAÇÃO ADICIONAL**

## **🔧 Scripts Úteis**

### **Backup antes da migração:**
```bash
# Fazer backup do banco atual
cp matrix.db matrix_backup_$(date +%Y%m%d_%H%M%S).db
```

### **Executar migração:**
```bash
# Aplicar novo schema
node executar_migracao_v2.js

# Migrar dados
node migrar_dados_v2.js
```

## **⚠️ Pontos de Atenção**

1. **Performance**: Novos índices podem impactar queries existentes
2. **Compatibilidade**: Manter rotas antigas funcionando durante transição
3. **Permissões**: Sistema novo de controle de acesso precisa ser bem testado
4. **Dados**: Migração deve preservar 100% das informações
5. **UX**: Interface deve permanecer intuitiva para usuários existentes

---

# 📞 **SISTEMA DE CHAMADOS - DETALHAMENTO**

## **📋 Visão Geral do Sistema de Chamados**

### **🎯 Objetivos:**
- Centralizar suporte técnico da Ecxus para clientes
- Rastrear todo ciclo de vida dos chamados
- Histórico completo de interações
- Identificar equipamentos com problemas recorrentes
- Métricas básicas de suporte

### **👥 Perfis de Usuário:**

#### **🏢 Usuários do Cliente:**
- **Acesso**: Apenas à sua unidade operacional
- **Pode**: Criar chamados, visualizar chamados da unidade
- **Não pode**: Alterar status, ver outras unidades, interagir após criação

#### **🔧 Usuários da Ecxus:**
- **Gerente de Suporte**: 
  - Acesso total a todos os chamados
  - Pode atribuir chamados aos técnicos
  - Pode alterar prioridades
  - Acesso a relatórios e métricas
- **Usuário do Suporte**:
  - Acesso aos chamados atribuídos a ele
  - Pode alterar status e adicionar observações
  - Integração com AD da Ecxus

---

## **🔄 Fluxo de Status dos Chamados**

```
[ABERTO] → [ATRIBUÍDO] → [EM_ANDAMENTO] → [RESOLVIDO] → [FECHADO]
    ↓            ↓              ↓
    ↓            ↓         [AGUARDANDO_CLIENTE]
    ↓            ↓              ↓
    ↓            ↓              ↓
    ↓            └──────────────┘
    ↓
[FECHADO] (se não atribuído)
```

### **📝 Regras de Transição:**
1. **ABERTO**: Status inicial quando cliente cria chamado
2. **ATRIBUÍDO**: Gerente atribui para um técnico
3. **EM_ANDAMENTO**: Técnico assume o chamado
4. **AGUARDANDO_CLIENTE**: Depende de ação do cliente
5. **RESOLVIDO**: Técnico resolveu o problema
6. **FECHADO**: Chamado finalizado

### **👤 Quem Pode Alterar Status:**
- **Qualquer usuário** pode alterar qualquer status
- **TODAS as alterações** são rastreadas no histórico
- **Observações obrigatórias** em certas transições

---

## **🏗️ Estrutura de Dados do Sistema**

### **📊 Tabela: chamados_v2**
```sql
CREATE TABLE chamados_v2 (
    id TEXT PRIMARY KEY,
    grupo_empresarial_id TEXT NOT NULL,
    unidade_operacional_id TEXT NOT NULL,
    suite_id TEXT, -- null = chamado geral da unidade
    equipamento_id TEXT, -- null = não específico
    titulo TEXT NOT NULL,
    descricao TEXT NOT NULL,
    categoria TEXT CHECK(categoria IN ('software', 'hardware')),
    status TEXT CHECK(status IN ('aberto', 'atribuido', 'em_andamento', 'aguardando_cliente', 'resolvido', 'fechado')) DEFAULT 'aberto',
    prioridade TEXT CHECK(prioridade IN ('baixa', 'media', 'alta', 'critica')) DEFAULT 'media',
    data_abertura DATETIME DEFAULT CURRENT_TIMESTAMP,
    data_fechamento DATETIME,
    tempo_resolucao INTEGER, -- em minutos
    aberto_por TEXT NOT NULL,
    atribuido_para TEXT, -- ID do técnico Ecxus
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    created_by TEXT,
    updated_by TEXT,
    
    FOREIGN KEY (grupo_empresarial_id) REFERENCES grupos_empresariais(id),
    FOREIGN KEY (unidade_operacional_id) REFERENCES unidades_operacionais(id),
    FOREIGN KEY (suite_id) REFERENCES suites_v2(id),
    FOREIGN KEY (equipamento_id) REFERENCES equipamentos_v2(id),
    FOREIGN KEY (aberto_por) REFERENCES usuarios(id),
    FOREIGN KEY (atribuido_para) REFERENCES usuarios_ecxus(id)
);
```

### **📝 Tabela: historico_chamados**
```sql
CREATE TABLE historico_chamados (
    id TEXT PRIMARY KEY,
    chamado_id TEXT NOT NULL,
    usuario_id TEXT NOT NULL,
    status_anterior TEXT,
    status_novo TEXT,
    observacoes TEXT NOT NULL,
    data_hora DATETIME DEFAULT CURRENT_TIMESTAMP,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    created_by TEXT,
    
    FOREIGN KEY (chamado_id) REFERENCES chamados_v2(id),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);
```

### **👨‍💻 Tabela: usuarios_ecxus**
```sql
CREATE TABLE usuarios_ecxus (
    id TEXT PRIMARY KEY,
    nome TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    perfil TEXT CHECK(perfil IN ('gerente_suporte', 'usuario_suporte')) DEFAULT 'usuario_suporte',
    ativo BOOLEAN DEFAULT TRUE,
    integracao_ad BOOLEAN DEFAULT TRUE,
    ultimo_login DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    created_by TEXT,
    updated_by TEXT
);
```

---

## **💻 Interfaces do Sistema**

### **📋 1. Lista de Chamados**
- **Filtros**: Status, Prioridade, Categoria, Unidade, Técnico
- **Colunas**: ID, Título, Status, Prioridade, Cliente/Unidade, Responsável, Data Abertura
- **Ações**: Ver Detalhes, Editar, Atribuir (se gerente)

### **➕ 2. Criar Chamado**
- **Campos Obrigatórios**: Título, Descrição, Categoria
- **Seleção**: Unidade (hierárquica), Suíte (opcional), Equipamento (opcional)
- **Observações**: Cliente não define prioridade

### **👁️ 3. Detalhes do Chamado**
- **Informações**: Dados completos + localização
- **Histórico**: Timeline de todas as alterações
- **Ações**: Alterar Status, Atribuir, Adicionar Observação

### **📊 4. Dashboard de Suporte**
- **Cards**: Chamados Abertos, Em Andamento, Tempo Médio
- **Gráficos**: Chamados por Status, Por Categoria, Por Prioridade
- **Lista**: Equipamentos com Recorrência

---

## **📈 Relatórios e Métricas (Básico)**

### **⏱️ Tempo Médio de Resolução**
- Calculado automaticamente quando status = 'fechado'
- Exibido no dashboard
- Filtros por período, categoria, técnico

### **🔄 Relatório de Reincidência**
- Equipamentos com 3+ chamados em 30 dias
- Destacar na lista de equipamentos
- Alert visual no dashboard

### **📊 Métricas Básicas**
- Total de chamados por período
- Distribuição por categoria (Software/Hardware)
- Chamados por prioridade
- Performance por técnico (futuro)

---

## **🔮 Funcionalidades Futuras (Marcadas para Implementação Posterior)**

### **📎 Anexos e Evidências**
- Upload de fotos/vídeos do problema
- Documentos de resolução
- Screenshots de configurações

### **📧 Sistema de Notificações**
- Email automático quando status mudar
- Notificações push para app mobile
- WhatsApp/Telegram para urgências

### **📊 Prioridades e SLA**
- **Definir SLA por prioridade**:
  - Crítica: 2 horas
  - Alta: 8 horas  
  - Média: 24 horas
  - Baixa: 72 horas
- **Escalação automática** quando SLA vencido
- **Dashboard de SLA** para gerência

### **🎯 Relatórios Avançados**
- Satisfação do cliente (pesquisa)
- Análise de tendências
- Relatórios executivos
- Integração com BI

### **🔗 Integrações**
- Sistema de billing da Ecxus
- ERP para gestão de peças/serviços
- Monitoramento automático de equipamentos
- API para criação automática de chamados

---

## **✅ Dados Fictícios para Protótipo**

### **👨‍💻 Usuários Ecxus (Exemplo)**
```
- Marcelo Silva (Gerente Suporte) - marcelo@ecxus.com.br
- João Santos (Suporte L1) - joao@ecxus.com.br  
- Maria Costa (Suporte L2) - maria@ecxus.com.br
```

### **📞 Chamados de Exemplo**
```
1. "Ar-condicionado suíte 101 não liga" - Hardware/Alta - Getan Veracruz
2. "Sistema não conecta com central" - Software/Média - Getan Novo Mundo
3. "TV não exibe canais" - Hardware/Baixa - Motel Coliseum
4. "Falha na automação de luzes" - Software/Crítica - Passion Oeste
```

### **📊 Histórico de Exemplo**
```
- 10:00 - Cliente João: Criou chamado
- 10:30 - Marcelo: Atribuiu para João Santos (Prioridade: Alta)
- 11:00 - João Santos: Iniciou atendimento
- 14:00 - João Santos: Aguardando eletricista do cliente
- 16:00 - João Santos: Problema resolvido após troca de disjuntor
- 16:30 - Marcelo: Fechou chamado
```

---

Este plano de implementação garante uma migração segura e gradual, mantendo o sistema funcionando durante toda a transição e preparando o Matrix para futuras expansões no ERP da Ecxus.

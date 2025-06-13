# ✅ Correção de Migração SQLite - Problema Categoria vs TipoSuite

## 🔍 Problema Identificado

A migração anterior estava incorreta porque:

1. **Estrutura JSON real**: As suítes têm uma propriedade `categoria` (não `tipoSuite`)
2. **Campo FK incorreto**: Usava `tipo_suite_id` mas deveria ser `categoria_id`
3. **Tabela incorreta**: Criava `tipos_suite` mas deveria ser `categoria_suite`
4. **Dados perdidos**: O campo `categoriaId` tinha valores NULL por usar estrutura errada

## 🛠️ Correções Aplicadas

### 1. **Schema SQLite Corrigido** (`matrix_sqlite_schema.sql`)

#### ❌ Estrutura Anterior (Incorreta)
```sql
-- ERRADO
CREATE TABLE tipos_suite (
    id INTEGER PRIMARY KEY,
    nome TEXT NOT NULL,
    descricao TEXT
);

CREATE TABLE suites (
    id INTEGER PRIMARY KEY,
    estabelecimento_id INTEGER NOT NULL,
    numero TEXT NOT NULL,
    tipo_suite_id INTEGER,  -- ❌ ERRADO
    FOREIGN KEY (tipo_suite_id) REFERENCES tipos_suite(id)
);
```

#### ✅ Estrutura Nova (Corrigida)
```sql
-- CORRETO
CREATE TABLE categoria_suite (
    id INTEGER PRIMARY KEY,
    cadastro_padrao BOOLEAN DEFAULT FALSE,
    descricao TEXT NOT NULL,
    estabelecimento_id INTEGER,
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    ultima_alteracao DATETIME DEFAULT CURRENT_TIMESTAMP,
    criado_por TEXT,
    alterado_por TEXT,
    FOREIGN KEY (estabelecimento_id) REFERENCES estabelecimentos(id)
);

CREATE TABLE suites (
    id INTEGER PRIMARY KEY,
    estabelecimento_id INTEGER NOT NULL,
    categoria_id INTEGER,  -- ✅ CORRETO
    descricao TEXT,
    ativo BOOLEAN DEFAULT TRUE,
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    ultima_alteracao DATETIME DEFAULT CURRENT_TIMESTAMP,
    criado_por TEXT,
    alterado_por TEXT,
    FOREIGN KEY (categoria_id) REFERENCES categoria_suite(id)  -- ✅ CORRETO
);
```

### 2. **Migrador Corrigido** (`json_to_sqlite_migrator.js`)

#### ❌ Código Anterior (Incorreto)
```javascript
// ERRADO - Não processava a propriedade "categoria"
migrateTiposSuite() {
  // Criava tipos fictícios ao invés de usar dados reais
}

migrateSuites() {
  const stmt = this.db.prepare(`
    INSERT OR REPLACE INTO suites (
      id, estabelecimento_id, numero, tipo_suite_id, ativo  -- ❌ tipo_suite_id
    ) VALUES (?, ?, ?, ?, ?)
  `);
  
  stmt.run(
    suite.id,
    suite.estabelecimentoId,
    suite.numero || '',
    suite.tipoSuite?.id || null,  // ❌ tipoSuite não existe
    suite.ativo !== false ? 1 : 0
  );
}
```

#### ✅ Código Novo (Corrigido)
```javascript
// CORRETO - Processa dados reais da propriedade "categoria"
migrateCategoriaSuite() {
  const suites = this.loadJSON('suites.json');
  
  // Extrair categorias únicas das suítes
  const categoriasMap = new Map();
  
  for (const suite of suites) {
    if (suite.categoria && suite.categoria.id) {
      categoriasMap.set(suite.categoria.id, suite.categoria);  // ✅ USA CATEGORIA REAL
    }
  }

  const stmt = this.db.prepare(`
    INSERT OR REPLACE INTO categoria_suite (
      id, cadastro_padrao, descricao, estabelecimento_id,
      data_criacao, ultima_alteracao, criado_por, alterado_por
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
}

migrateSuites() {
  const stmt = this.db.prepare(`
    INSERT OR REPLACE INTO suites (
      id, estabelecimento_id, categoria_id, descricao, ativo  -- ✅ categoria_id
    ) VALUES (?, ?, ?, ?, ?)
  `);
  
  stmt.run(
    suite.id,
    suite.estabelecimentoId,
    suite.categoriaId || null,  // ✅ USA categoriaId REAL
    suite.descricao || '',      // ✅ USA descricao da suite
    suite.ativo !== false ? 1 : 0
  );
}
```

### 3. **APIs Atualizadas**

#### Nova API: `/api/categoria-suite`
```typescript
// Busca categorias de suíte
SELECT 
  cs.id,
  cs.cadastro_padrao as cadastroPadrao,
  cs.descricao,
  cs.estabelecimento_id as estabelecimentoId
FROM categoria_suite cs
ORDER BY cs.descricao
```

#### API Corrigida: `/api/suites`
```typescript
// ANTES: Buscava tipos_suite (inexistente)
// AGORA: Busca categoria_suite (correto)
SELECT 
  s.id,
  s.estabelecimento_id as estabelecimentoId,
  s.descricao,
  s.categoria_id as categoriaId,  -- ✅ CORRETO
  cs.descricao as categoriaNome
FROM suites s
LEFT JOIN categoria_suite cs ON s.categoria_id = cs.id  -- ✅ CORRETO
```

### 4. **DataProcessor Atualizado**

#### Função de Conversão Nova
```typescript
// Converte categoria do SQLite para TipoSuite (interface TypeScript)
function converterCategoria(categoria: SuiteRaw['categoria']): TipoSuite {
  if (!categoria) {
    return { id: '1', nome: 'Standard', descricao: 'Suíte padrão' }
  }
  
  return {
    id: String(categoria.id),
    nome: categoria.nome || categoria.descricao || 'Sem categoria',
    descricao: categoria.descricao || categoria.nome || 'Categoria sem descrição'
  }
}
```

## 📊 Estrutura de Dados Real (JSON)

### Exemplo de Suíte com Categoria
```json
{
  "categoria": {
    "cadastroPadrao": false,
    "descricao": "CHICAGO",
    "estabelecimentoId": 2,
    "id": 1000000015,
    "dataCriacao": "2022-08-01T00:00:00",
    "ultimaAlteracao": "0001-01-01T00:00:00",
    "criadoPor": "Admin",
    "alteradoPor": "admin"
  },
  "categoriaId": 1000000015,  // ✅ FK para categoria
  "descricao": "Apartamento 1",
  "ativo": true,
  "id": 2,
  "estabelecimentoId": 2
}
```

## 🔄 Como Executar a Migração Corrigida

### 1. Execute o migrador corrigido:
```bash
node executar_migracao.js
```

### 2. Ou execute diretamente:
```bash
node json_to_sqlite_migrator.js
```

### 3. Teste a conexão:
```bash
npm run dev
# Acesse: http://localhost:3000/api/test-db
```

### 4. Verifique as APIs:
```bash
curl http://localhost:3000/api/categoria-suite
curl http://localhost:3000/api/suites
curl http://localhost:3000/api/dashboard
```

## ✅ Resultado Esperado

### Antes da Correção:
- ❌ `categoria_id` = NULL para todas as suítes
- ❌ Tabela `tipos_suite` vazia ou inexistente
- ❌ Dashboard sem dados corretos

### Depois da Correção:
- ✅ `categoria_id` preenchido com IDs reais das categorias
- ✅ Tabela `categoria_suite` populada com dados do JSON
- ✅ Dashboard funcionando com dados reais
- ✅ Suítes associadas às suas categorias corretas

## 🎯 Verificação de Sucesso

Execute estas queries no banco para verificar:

```sql
-- Verificar categorias migradas
SELECT COUNT(*) as total_categorias FROM categoria_suite;

-- Verificar suítes com categoria
SELECT COUNT(*) as suites_com_categoria 
FROM suites 
WHERE categoria_id IS NOT NULL;

-- Ver exemplos
SELECT s.id, s.descricao as suite, cs.descricao as categoria
FROM suites s
JOIN categoria_suite cs ON s.categoria_id = cs.id
LIMIT 5;
```

## 🚀 Migração Pronta!

Agora a estrutura SQLite está alinhada com a estrutura real dos dados JSON, e o campo `categoria_id` deve estar preenchido corretamente! 🎉

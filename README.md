# 🏢 Matrix POC - Sistema de Gestão Ecxus

Sistema de gestão desenvolvido para a **Ecxus Tecnologia**, focado no gerenciamento de equipamentos, clientes, unidades e chamados de suporte. O projeto implementa um dashboard moderno com visualizações interativas usando Next.js, TypeScript e dados mockados.

## 📋 Visão Geral

O **Matrix** é um protótipo (POC) que demonstra:
- 📊 Dashboard com métricas e gráficos interativos
- 🏢 Gestão de clientes/empresas e estabelecimentos
- 🔧 Cadastro e controle de equipamentos
- 🔗 Sistema de associação equipamento ↔ suíte
- 📞 Gerenciamento de chamados de suporte
- 🗄️ Dados de demonstração em formato JSON

**Arquitetura:** Empresa → Unidade → Suíte → Equipamentos

## 🛠️ Stack Tecnológica

- **Framework:** Next.js 15 com App Router
- **Linguagem:** TypeScript 5
- **Dados:** JSON files (dados mockados)
- **Estilização:** Tailwind CSS 4
- **Componentes:** Radix UI
- **Gráficos:** Recharts 2.12.7
- **Ícones:** Lucide React
- **Containerização:** Docker + Docker Compose

## 🚀 Configuração do Ambiente

### 📋 Pré-requisitos

#### **Windows:**
```powershell
# Node.js 18+ (via chocolatey ou site oficial)
choco install nodejs

# Docker Desktop
# Baixar em: https://www.docker.com/products/docker-desktop/

# Git (se não tiver)
choco install git
```

#### **macOS:**
```bash
# Node.js 18+ (via Homebrew)
brew install node

# Docker Desktop
brew install --cask docker

# Ou baixar em: https://www.docker.com/products/docker-desktop/
```

#### **Verificar instalações:**
```bash
node --version    # >=18.0.0
npm --version     # >=8.0.0
docker --version  # >=20.0.0
docker-compose --version  # >=2.0.0
```

### 📁 Clone e Setup

```bash
# 1. Clonar o repositório
git clone [URL_DO_REPOSITORIO]
cd matrix-poc

# 2. Instalar dependências
npm install

# 3. Configurar ambiente
cp .env.example .env
```

## 🎮 Executando a Aplicação

### 🐳 **Método 1: Docker (Recomendado)**

#### **Setup Inicial (Uma vez):**
```bash
# Criar container
npm run docker:create

# Verificar se está rodando
npm run docker:status
```

#### **Uso Diário:**
```bash
# Iniciar aplicação
npm run docker:start

# Parar aplicação
npm run docker:stop

# Ver logs
npm run docker:logs

# Reiniciar
npm run docker:restart
```

#### **Via Docker Desktop:**
1. Abrir Docker Desktop
2. Ir na aba **"Containers"**
3. Encontrar **"matrix-web"**
4. Usar botões ▶️ **START** / ⏸️ **STOP**

### 💻 **Método 2: Desenvolvimento Local**

```bash
# Desenvolvimento com hot reload
npm run dev

# Ou acessível na rede local
npm run dev:network

# Build para produção
npm run build
npm start
```

### 🌐 **Acessos**

#### **Desenvolvimento Local:**
- **Dashboard:** http://localhost:3000
- **Rede Local:** http://SEU_IP:3000
- **Health Check:** http://localhost:3000/api/health
- **Dashboard API:** http://localhost:3000/api/dashboard

#### **Servidor de Deploy (CI/CD):**
- **DEV:** http://localhost:6000 🆕

> **Nota:** A porta 6000 é configurada automaticamente pelo pipeline CI/CD.

## 🗂️ Estrutura do Projeto

```
matrix-poc/
├── src/
│   ├── app/                    # App Router do Next.js
│   │   ├── api/               # API Routes
│   │   │   ├── dashboard/     # Métricas do dashboard
│   │   │   ├── clientes/      # CRUD de clientes
│   │   │   ├── equipamentos/  # CRUD de equipamentos
│   │   │   ├── chamados/      # Gestão de chamados
│   │   │   └── health/        # Health check
│   │   ├── components/        # Componentes React
│   │   │   ├── ui/           # Componentes base (shadcn/ui)
│   │   │   ├── charts/       # Gráficos específicos
│   │   │   └── sidebar/      # Menu lateral
│   │   ├── clientes/         # Páginas de clientes
│   │   ├── equipamentos/     # Páginas de equipamentos
│   │   ├── associacoes/      # Páginas de associações
│   │   └── page.tsx          # Dashboard principal
│   ├── data/
│   │   └── mock-data.json    # Dados de demonstração
│   ├── types/
│   │   └── index.ts          # Definições TypeScript
│   └── hooks/
│       └── useDashboardData.ts
├── public/                   # Arquivos estáticos
├── docs/                     # Documentação
├── docker-compose.yml        # Configuração Docker
├── Dockerfile               # Imagem Docker
└── package.json            # Dependências e scripts
```

## 🗄️ Dados do Sistema

### **Estrutura de Dados Mockados:**
- **clientes** - Empresas/redes de estabelecimentos
- **estabelecimentos** - Unidades físicas dos clientes
- **categoria_suite** - Tipos de suíte (Standard, Premium, etc.)
- **suites** - Quartos/suítes dos estabelecimentos
- **equipamentos** - Dispositivos (AR, Central, etc.)
- **associações** - Relacionamentos equipamento ↔ suíte
- **chamados** - Tickets de suporte

### **Fonte dos Dados:**
Os dados de demonstração estão localizados em `src/data/mock-data.json` e simulam um ambiente real com empresas, equipamentos e chamados fictícios.

## 🧪 Desenvolvimento e Testes

### **Estrutura de Development:**

```bash
# Iniciar em modo desenvolvimento
npm run dev

# Verificar linting
npm run lint

# Build para testar produção
npm run build
```

### **Testando APIs:**

```bash
# Health check
curl http://localhost:3000/api/health

# Dashboard data
curl http://localhost:3000/api/dashboard

# Listar clientes
curl http://localhost:3000/api/clientes

# Listar equipamentos
curl http://localhost:3000/api/equipamentos
```

### **Debugging:**
```bash
# Logs da aplicação (Docker)
npm run docker:logs

# Verificar health da aplicação
curl http://localhost:3000/api/health
```

## 📝 Trabalhando em Tarefas

### **1. Fluxo de Desenvolvimento:**

```bash
# 1. Criar branch para a tarefa
git checkout -b feature/nome-da-feature

# 2. Fazer alterações no código
# Editar arquivos necessários...

# 3. Testar localmente
npm run dev
# Ou
npm run docker:start

# 4. Verificar se tudo funciona
curl http://localhost:3000/api/health
```

### **2. Principais Diretórios para Editar:**

#### **📊 Dashboard/Métricas:**
- `src/app/page.tsx` - Página principal
- `src/app/api/dashboard/route.ts` - API do dashboard
- `src/app/components/charts/` - Gráficos

#### **👥 Clientes:**
- `src/app/clientes/` - Páginas de clientes
- `src/app/api/clientes/route.ts` - API de clientes

#### **🔧 Equipamentos:**
- `src/app/equipamentos/` - Páginas de equipamentos
- `src/app/api/equipamentos/route.ts` - API de equipamentos

#### **🔗 Associações:**
- `src/app/associacoes/` - Sistema de associação
- `src/app/api/associacoes/route.ts` - API de associações

#### **🎨 UI/Componentes:**
- `src/app/components/ui/` - Componentes base
- `src/app/components/` - Componentes específicos

### **3. Padrões de Código:**

#### **API Routes (Next.js):**
```typescript
// src/app/api/exemplo/route.ts
import { NextResponse } from 'next/server';
import { mockData } from '@/data';

export async function GET() {
  try {
    // Simular delay de API real
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const data = mockData.exemploData;
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro ao buscar dados' },
      { status: 500 }
    );
  }
}
```

#### **Componentes React:**
```tsx
// src/app/components/MeuComponente.tsx
'use client';

import { useState } from 'react';
import { Button } from '@/app/components/ui/button';

export function MeuComponente() {
  const [loading, setLoading] = useState(false);
  
  return (
    <div className="p-4">
      <Button onClick={() => setLoading(!loading)}>
        {loading ? 'Carregando...' : 'Carregar'}
      </Button>
    </div>
  );
}
```

#### **Trabalhando com Dados Mockados:**
```typescript
// src/data/mock-data.json usage
import { mockData } from '@/data';

// Buscar múltiplos registros
const clientes = mockData.clientes.filter(c => c.ativo);

// Buscar um registro
const cliente = mockData.clientes.find(c => c.id === id);
```

## 🚢 Fazendo Commit

### **1. Verificar Alterações:**
```bash
# Ver arquivos modificados
git status

# Ver diferenças
git diff

# Adicionar arquivos específicos
git add src/app/components/MeuComponente.tsx
git add src/app/api/nova-feature/route.ts
```

### **2. Commit Patterns:**
```bash
# Feature nova
git commit -m "feat: adiciona componente de filtro de equipamentos"

# Correção de bug
git commit -m "fix: corrige erro na busca de clientes"

# Refatoração
git commit -m "refactor: melhora performance da query de dashboard"

# Documentação
git commit -m "docs: atualiza README com instruções de deploy"

# Estilo/formatação
git commit -m "style: aplica linting no componente Sidebar"

# Testes
git commit -m "test: adiciona testes para API de equipamentos"
```

### **3. Push e Pull Request:**
```bash
# Enviar para repositório
git push origin feature/nome-da-feature

# Criar Pull Request via interface web
# Ou via CLI se configurado
```

### **4. Checklist de Commit:**
- [ ] ✅ Código testado localmente
- [ ] ✅ Aplicação inicia sem erros
- [ ] ✅ APIs respondem corretamente
- [ ] ✅ Interface funciona como esperado
- [ ] ✅ Sem erros no console do browser
- [ ] ✅ Dados mockados funcionam corretamente
- [ ] ✅ Linting passa (`npm run lint`)
- [ ] ✅ Build funciona (`npm run build`)

## 🐛 Troubleshooting

### **Problemas Comuns:**

#### **Container não inicia:**
```bash
# Ver logs detalhados
npm run docker:logs

# Rebuild do zero
npm run docker:rebuild

# Verificar porta
lsof -i :3000
```

#### **Dados mockados não carregam:**
```bash
# Testar conexão
curl http://localhost:3000/api/health

# Verificar arquivo de dados
ls -la src/data/mock-data.json

# Verificar formato JSON
npm run lint
```

#### **Dependências faltando:**
```bash
# Reinstalar
rm -rf node_modules package-lock.json
npm install

# Ou no Docker
npm run docker:rebuild
```

#### **Conflito de Portas:**
```bash
# Local - Port 3000 ocupada
# macOS/Linux
lsof -i :3000
sudo kill -9 PID

# Windows
netstat -ano | findstr :3000
taskkill /PID 1234 /F

# Verificar porta do servidor (se necessário)
netstat -ano | findstr ":6000"
```

## 📚 Recursos Úteis

### **Documentação:**
- [Next.js 15 Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Radix UI](https://www.radix-ui.com/)
- [Recharts](https://recharts.org/)
- [TypeScript](https://www.typescriptlang.org/docs/)

### **Comandos Úteis:**
```bash
# Scripts NPM disponíveis
npm run                    # Lista todos os scripts

# Docker
npm run docker:status      # Status dos containers
npm run docker:logs        # Ver logs
npm run docker:rebuild     # Rebuild completo

# Desenvolvimento
npm run dev               # Modo desenvolvimento
npm run lint              # Verificar código
npm run build             # Build produção
```

## 🤝 Contribuição

1. **Fork** o projeto
2. **Criar branch** para feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** as mudanças (`git commit -m 'feat: Add some AmazingFeature'`)
4. **Push** para branch (`git push origin feature/AmazingFeature`)
5. **Abrir Pull Request**

## 📄 Licença

Este projeto está sob licença da **Ecxus Tecnologia**. Veja o arquivo `LICENSE` para mais detalhes.

## 🆘 Suporte

- **Issues:** Use o sistema de issues do repositório
- **Documentação:** Consulte a pasta `/docs`
- **Email:** suporte@ecxus.com.br

---

**Desenvolvido com ❤️ pela equipe Ecxus Tecnologia**
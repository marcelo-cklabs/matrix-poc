# Matrix Protótipo - Dashboard

## Como Executar

### 🔧 **Desenvolvimento Local**
1. **Instalar dependências**:
   ```bash
   cd C:\dev\matrix-poc\src\matrix
   npm install
   ```

2. **Executar em modo desenvolvimento**:
   ```bash
   # Apenas local
   npm run dev
   
   # Disponível na rede local
   npm run dev:network
   ```

3. **Acessar**:
   - **Local**: `http://localhost:3000`
   - **Rede local**: `http://192.168.1.203:3000`

### 🏭 **Produção (Recomendado para demonstrações)**
1. **Fazer build**:
   ```bash
   npm run build
   ```

2. **Executar em produção**:
   ```bash
   # Apenas local
   npm start
   
   # Disponível na rede local
   npm run start:network
   ```

### 📱 **Acesso de Outros Dispositivos**
- **Computadores na rede**: `http://192.168.1.203:3000`
- **Celulares/tablets**: Mesmo endereço no navegador
- **Verificar IP**: Execute `ipconfig` no Windows para confirmar seu IP

## Fase 1 Implementada ✅

### Dashboard Principal
- ✅ Layout com sidebar retrátil
- ✅ Cards de métricas principais
- ✅ Gráfico de barras: Empresas com chamados abertos
- ✅ Gráfico de pizza: Distribuição de painéis não associados
- ✅ Tabela de atividades recentes
- ✅ Tema escuro com cores da Ecxus

### Características Técnicas
- **Next.js 15** com App Router
- **Tailwind CSS 4** para estilização
- **Recharts** para gráficos interativos
- **Lucide React** para ícones
- **TypeScript** para tipagem
- **Dados fictícios** para demonstração

### Estrutura de Cores (Ecxus)
- **Primária**: #4A90E2 (azul Ecxus)
- **Background**: #0f0f0f (escuro)
- **Cards**: #1a1a1a
- **Sidebar**: #1a1a1a
- **Borders**: #333333

## Próximos Passos

### Fase 2: Cadastro de Empresas
- Formulário de empresa
- Gestão de unidades
- Gestão de suítes

### Fase 3: Cadastro de Equipamentos
- Formulário baseado na imagem fornecida
- Validações de campos
- Lista de equipamentos

### Fase 4: Sistema de Associações
- Interface de associação equipamento ↔ suíte
- Relatórios
- Gestão de equipamentos órfãos

## Comandos Úteis

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Executar produção
npm start

# Lint do código
npm run lint
```

## Estrutura do Projeto

```
app/
├── components/           # Componentes React
│   ├── ui/              # Componentes base (Card, Button)
│   ├── charts/          # Gráficos do dashboard
│   ├── sidebar/         # Menu lateral
│   └── Dashboard.tsx    # Componente principal
├── data/                # Dados fictícios (JSON)
├── hooks/               # React hooks customizados
├── lib/                 # Utilitários
├── types/               # Definições TypeScript
├── globals.css          # Estilos globais (tema escuro)
├── layout.tsx           # Layout principal com sidebar
└── page.tsx             # Página inicial (dashboard)
```

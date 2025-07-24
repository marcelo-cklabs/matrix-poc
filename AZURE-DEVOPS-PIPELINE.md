# 🚀 Matrix POC - Azure DevOps Pipeline

## 📋 Visão Geral

Este documento descreve o pipeline de CI/CD criado para o Matrix POC, baseado nos padrões dos projetos CK-Labs e Goyaz.web. O pipeline foi simplificado para incluir apenas o ambiente **DEV**, conforme solicitado.

## 🏗️ Arquitetura do Pipeline

### Estrutura de Branches
```
main/dev → Build → Test → Deploy DEV
feature/* → Build → Test (sem deploy)
hotfix/* → Build → Test → Deploy DEV
```

### Ambientes
- **DEV**: Único ambiente configurado
  - Branch: `dev` ou `main`
  - Porta: `3000`
  - Container: `matrix-poc-dev`

## 📁 Arquivos Criados

### 1. `azure-pipelines.yml`
Pipeline principal com 3 estágios:
- **Build**: Construção da imagem Docker + testes
- **DeployDev**: Deploy para ambiente DEV
- **Notifications**: Notificações de resultado

### 2. `Dockerfile`
Dockerfile otimizado baseado nos outros projetos:
- **Multi-stage build** para otimização
- **Node.js 22 Alpine** para menor tamanho
- **Output standalone** do Next.js
- **Usuário não-root** para segurança

### 3. `.dockerignore`
Arquivo para otimizar a build do Docker:
- Exclui `node_modules`, `.next`, documentação
- Inclui arquivos específicos do Matrix POC

### 4. `docker-compose.yml` (atualizado)
Configuração simplificada:
- Container principal (`matrix-poc`)
- Container de desenvolvimento (`matrix-poc-dev`)
- Healthchecks configurados
- Volumes para logs

### 5. `next.config.mjs` (atualizado)
Configuração otimizada para Docker:
- **Output standalone** habilitado
- **Configurações de produção** otimizadas
- **Variáveis de ambiente** configuradas

## 🎯 Configuração no Azure DevOps

### 1. Pré-requisitos

#### Agent Pool: "CORUSCANT"
```yaml
pool:
  name: "CORUSCANT"
  demands:
    - agent.name -equals Yoda
```

#### Environment: "matrix-poc-dev"
No Azure DevOps, criar o environment:
1. **Pipelines** > **Environments**
2. **New environment**
3. **Name**: `matrix-poc-dev`
4. **Resource type**: `None`

### 2. Variáveis do Pipeline

| Variável | Valor | Descrição |
|----------|-------|-----------|
| `imageName` | `matrix-poc` | Nome da imagem Docker |
| `containerName` | `matrix-poc-container` | Nome do container principal |
| `testPort` | `3001` | Porta para testes |
| `devPort` | `3000` | Porta do ambiente DEV |

### 3. Triggers Configurados

#### Push Triggers:
- `dev`, `main`
- `feature/*`, `u-*`
- `hotfix/*`, `bugfix/*`

#### Pull Request Triggers:
- Target: `dev`, `main`
- Exclude: `*.md`, `docs/*`

## 🔄 Fluxo do Pipeline

### Stage 1: Build
1. **Checkout** do código fonte
2. **Exibir informações** do build
3. **Verificar versões** das ferramentas
4. **Build da imagem Docker**
5. **Aplicar tags** (BuildNumber, latest, branch)
6. **Health check** da aplicação
7. **Testes funcionais** (Dashboard, APIs)
8. **Cleanup** do container de teste
9. **Salvar artefato** da imagem

### Stage 2: DeployDev
1. **Parar containers** existentes
2. **Deploy novo container** com imagem atual
3. **Verificar deploy** (health check + APIs)
4. **Cleanup** de imagens antigas

### Stage 3: Notifications
1. **Resumo do deployment** (sucesso)
2. **Instruções de debug** (falha)

## 🧪 Testes Implementados

### Health Check Test
```powershell
GET http://localhost:3001/api/health
- Verifica status: "ok"
- Valida tipo de dados: "mock-data"
- Confirma uptime da aplicação
```

### Functional Tests
```powershell
# Dashboard principal
GET http://localhost:3001/

# API do Dashboard
GET http://localhost:3001/api/dashboard
- Verifica estrutura: metricas, chamadosPorCliente
- Confirma dados mockados
```

## 🚀 Como Usar

### 1. Fazer Push para Dev
```bash
git checkout dev
git add .
git commit -m "feat: nova funcionalidade"
git push origin dev
```

### 2. Monitorar o Pipeline
1. Ir para **Azure DevOps** > **Pipelines**
2. Localizar **matrix-poc** pipeline
3. Acompanhar execução em tempo real
4. Verificar logs de cada stage

### 3. Acessar Aplicação DEV
Após deploy bem-sucedido:
```
URL Principal: http://localhost:3000
Health Check: http://localhost:3000/api/health
API Dashboard: http://localhost:3000/api/dashboard
```

## 🐛 Troubleshooting

### Problemas Comuns

#### 1. Build Falha
```bash
# Verificar se Next.js está configurado corretamente
npm run build

# Verificar Dockerfile localmente
docker build -t matrix-poc-test .
docker run -p 3001:3000 matrix-poc-test
```

#### 2. Health Check Falha
```bash
# Verificar se API health está funcionando
curl http://localhost:3000/api/health

# Verificar logs do container
docker logs matrix-poc-dev
```

#### 3. Deploy Falha
```bash
# Verificar containers em execução
docker ps -a

# Verificar se porta está livre
netstat -an | findstr :3000

# Restart manual
docker restart matrix-poc-dev
```

#### 4. Imagem não Encontrada
```bash
# Listar imagens disponíveis
docker images matrix-poc

# Rebuild se necessário
docker-compose build --no-cache
```

### Logs Úteis

#### Pipeline Logs
- **Build Stage**: Verificar se build do Next.js passou
- **Test Stage**: Verificar health check e testes funcionais
- **Deploy Stage**: Verificar se container iniciou corretamente

#### Container Logs
```bash
# Logs em tempo real
docker logs -f matrix-poc-dev

# Logs das últimas 100 linhas
docker logs --tail 100 matrix-poc-dev
```

## 🔧 Comandos Úteis

### Docker
```bash
# Build local
docker build -t matrix-poc .

# Run local
docker run -p 3000:3000 matrix-poc

# Docker Compose
docker-compose up -d
docker-compose logs -f
docker-compose down

# Cleanup
docker system prune -f
docker image prune -f
```

### Next.js
```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build
npm start

# Verificar health
curl http://localhost:3000/api/health
```

### Pipeline Management
```bash
# Verificar status dos containers
docker ps --filter "name=matrix-poc"

# Verificar imagens
docker images matrix-poc

# Verificar uso de porta
netstat -an | findstr :3000
```

## 📊 Métricas e Monitoramento

### Health Check Response
```json
{
  "status": "ok",
  "timestamp": "2025-01-23T...",
  "uptime": 120.5,
  "environment": "development",
  "version": "1.0.0",
  "memory": {
    "used": 45,
    "total": 128,
    "external": 12
  },
  "database": {
    "type": "mock-data",
    "status": "healthy",
    "description": "Sistema usando dados de teste em memória"
  }
}
```

### Container Stats
```bash
# Uso de recursos
docker stats matrix-poc-dev

# Informações do container
docker inspect matrix-poc-dev
```

## 🚀 Otimizações Implementadas

### Dockerfile
- **Multi-stage build** para reduzir tamanho
- **Alpine Linux** para menor footprint
- **Node.js 22** para melhor performance
- **Usuário não-root** para segurança
- **Output standalone** do Next.js

### Pipeline
- **Parallel testing** com health check + functional tests
- **Image caching** com tags inteligentes
- **Cleanup automático** de imagens antigas
- **Rollback** em caso de falha

### Next.js
- **Standalone output** para Docker otimizado
- **Compressão** habilitada
- **Source maps** desabilitados em produção
- **Bundle optimization** para Recharts e Lucide

## 📈 Diferenças dos Outros Projetos

### vs CK-Labs Site
- **Ambientes**: Apenas DEV (vs DEV/STG/PROD)
- **SSL**: Não configurado (vs Nginx + Certbot)
- **Porta**: 3000 (vs 5000-5002)
- **Complexidade**: Simplificado

### vs Goyaz.web
- **Ambientes**: Apenas DEV (vs DEV/PROD)
- **SSL**: Não configurado (vs SSL automático)
- **Porta**: 3000 (vs 4000)
- **Nginx**: Não incluído

### Específico do Matrix POC
- **Dados**: Mock data em JSON (vs banco de dados)
- **Health check**: Endpoint `/api/health`
- **APIs**: Dashboard, clientes, equipamentos
- **Testes**: Funcionais específicos do Matrix

## 🎯 Próximos Passos

Se precisar expandir o pipeline futuramente:

1. **Adicionar Staging**:
   - Criar environment `matrix-poc-staging`
   - Adicionar stage `DeployStaging`
   - Configurar porta diferente (ex: 3001)

2. **Adicionar Produção**:
   - Criar environment `matrix-poc-production`
   - Configurar Nginx + SSL (como outros projetos)
   - Implementar estratégia de rollback

3. **Melhorar Testes**:
   - Adicionar testes unitários
   - Implementar testes E2E
   - Configurar coverage reports

4. **Monitoramento**:
   - Integrar com Azure Monitor
   - Configurar alertas
   - Implementar logging estruturado

## 📝 Checklist de Deploy

### Antes do Push
- [ ] ✅ Código testado localmente
- [ ] ✅ `npm run build` funciona
- [ ] ✅ `npm run lint` passa
- [ ] ✅ Health check responde
- [ ] ✅ APIs funcionam

### Durante o Pipeline
- [ ] ✅ Build stage passou
- [ ] ✅ Testes funcionais passaram
- [ ] ✅ Deploy stage concluído
- [ ] ✅ Health check pós-deploy OK

### Após o Deploy
- [ ] ✅ Aplicação acessível
- [ ] ✅ Dashboard carrega
- [ ] ✅ APIs respondem
- [ ] ✅ Logs sem erros

---

**Pipeline criado por:** Claude AI  
**Data:** Janeiro 2025  
**Baseado em:** CK-Labs Site + Goyaz.web  
**Versão:** 1.0.0
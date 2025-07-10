# 🐳 Matrix POC - Configuração Docker

Este guia explica como executar o Matrix POC usando Docker, especialmente útil para desenvolvimento em diferentes sistemas operacionais (incluindo macOS).

## 📋 Pré-requisitos

- **Docker** (versão 20.0 ou superior)
- **Docker Compose** (versão 2.0 ou superior)

### Instalação no macOS

```bash
# Usando Homebrew
brew install docker docker-compose

# Ou baixar Docker Desktop
# https://www.docker.com/products/docker-desktop/
```

## 🚀 Início Rápido

### 1. Setup Automático

```bash
# Dar permissão ao script
chmod +x setup-docker.sh

# Executar setup completo
./setup-docker.sh
```

### 2. Setup Manual

```bash
# 1. Criar arquivo de ambiente
cp .env.example .env

# 2. Fazer build da aplicação
docker-compose build

# 3. Iniciar containers
docker-compose up -d

# 4. Verificar se está funcionando
docker-compose ps
```

## 📝 Comandos Disponíveis

### Scripts NPM

```bash
# Docker com docker-compose
npm run docker:compose        # Subir com docker-compose
npm run docker:compose:build  # Build e subir
npm run docker:stop          # Parar containers

# Docker standalone
npm run docker:build         # Build da imagem
npm run docker:run          # Executar container
```

### Comandos Docker Diretos

```bash
# Gerenciamento básico
docker-compose up -d          # Subir em background
docker-compose down          # Parar e remover containers
docker-compose logs -f       # Ver logs em tempo real
docker-compose restart      # Reiniciar services

# Debug e manutenção
docker-compose exec matrix-web sh  # Acessar container
docker-compose build --no-cache    # Build sem cache
docker system prune -f             # Limpar sistema Docker
```

## 🔧 Configuração

### Arquivo .env

```bash
# Configurações da aplicação
NEXT_PUBLIC_APP_NAME=Matrix
NEXT_PUBLIC_APP_VERSION=1.0.0
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# Configurações de ambiente
NODE_ENV=production
PORT=3000
HOSTNAME=0.0.0.0
```

### Portas Utilizadas

- **3000**: Aplicação Matrix POC
- **80**: Nginx (apenas com profile production)
- **443**: HTTPS (apenas com profile production)

## 🏗️ Arquitetura Docker

### Multi-stage Build

1. **Base**: Node.js 20 Alpine com dependências básicas
2. **Builder**: Instala dependências e faz build da aplicação
3. **Runner**: Imagem final otimizada apenas com arquivos necessários

### Características

- **Imagem otimizada**: ~150MB final
- **Usuário não-root**: Segurança aprimorada
- **Standalone output**: Next.js otimizado
- **Health checks**: Monitoramento automático

## 🗄️ SQLite no Docker

### Configuração do Banco

O Matrix POC usa SQLite com implementação híbrida:
- **better-sqlite3**: Para performance em containers Linux
- **sql.js**: Fallback para compatibilidade

### Persistência de Dados

```yaml
volumes:
  - matrix-sqlite-data:/app/public  # Persiste o banco SQLite
```

### Inicialização do Banco

O container automaticamente:
1. Verifica se existe `matrix.db`
2. Executa migração se encontrar dados JSON
3. Cria banco vazio com dados demo se necessário

## 🌐 Acesso

Após subir os containers:

- **Local**: http://localhost:3000
- **Rede local**: http://SEU_IP:3000

Para descobrir seu IP:

```bash
# macOS/Linux
hostname -I | awk '{print $1}'

# Windows
ipconfig | findstr "IPv4"
```

## 🐛 Troubleshooting

### Container não inicia

```bash
# Verificar logs
docker-compose logs matrix-web

# Verificar se a porta está ocupada
lsof -i :3000

# Rebuild completo
docker-compose down
docker system prune -f
docker-compose build --no-cache
docker-compose up -d
```

### Problemas com SQLite

```bash
# Verificar banco dentro do container
docker-compose exec matrix-web ls -la /app/public/

# Executar diagnóstico do banco
docker-compose exec matrix-web node init-database.js

# Recriar banco do zero
docker-compose exec matrix-web rm -f /app/public/matrix.db
docker-compose restart matrix-web
```

### Problemas de permissão (macOS)

```bash
# Resetar Docker Desktop
# Docker Desktop > Troubleshoot > Reset to factory defaults

# Verificar permissões do Docker
sudo chmod 666 /var/run/docker.sock
```

### Problemas de memória

```bash
# Aumentar memória do Docker Desktop
# Docker Desktop > Settings > Resources > Memory: 4GB+

# Limpar cache
docker system prune -a -f
```

## 📊 Monitoramento

### Health Checks

O container possui health check automático:

```bash
# Verificar status
docker-compose ps

# Verificar health check específico
docker inspect matrix-web | grep -A 10 Health

# Testar endpoint manualmente
curl http://localhost:3000/api/health
```

### Logs

```bash
# Logs em tempo real
docker-compose logs -f

# Logs específicos do Matrix
docker-compose logs -f matrix-web

# Últimas 100 linhas
docker-compose logs --tail=100 matrix-web
```

## 🔄 Desenvolvimento

### Hot Reload (Desenvolvimento)

Para desenvolvimento com hot reload:

```bash
# Sobrescrever comando para desenvolvimento
docker-compose -f docker-compose.dev.yml up -d
```

### Volumes para Desenvolvimento

Adicionar no docker-compose para desenvolvimento:

```yaml
volumes:
  - ./src:/app/src:ro
  - ./public:/app/public:ro
```

## 🚀 Deploy

### Produção Local

```bash
# Com nginx
docker-compose --profile production up -d
```

### Deploy Remoto

```bash
# Build para produção
docker build -t matrix-poc:latest .

# Tag para registry
docker tag matrix-poc:latest seu-registry/matrix-poc:latest

# Push para registry
docker push seu-registry/matrix-poc:latest
```

## 📋 Checklist de Verificação

- [ ] Docker e Docker Compose instalados
- [ ] Arquivo .env configurado
- [ ] Porta 3000 disponível
- [ ] Build concluído sem erros
- [ ] Container rodando (docker-compose ps)
- [ ] Aplicação acessível no navegador
- [ ] Health check OK
- [ ] Banco SQLite funcionando

## 💡 Dicas

1. **Performance**: Use SSD para melhor performance do Docker
2. **Memória**: Configure pelo menos 4GB para Docker Desktop
3. **Logs**: Use `docker-compose logs -f` para debug
4. **Cache**: Use `--no-cache` apenas quando necessário
5. **Limpeza**: Execute `docker system prune` periodicamente
6. **SQLite**: O banco é persistido em volume Docker

## 🆘 Suporte

Se encontrar problemas:

1. Verifique os logs: `docker-compose logs -f`
2. Teste conectividade: `curl http://localhost:3000`
3. Teste SQLite: `curl http://localhost:3000/api/health`
4. Rebuild: `docker-compose build --no-cache`
5. Reset Docker: Docker Desktop > Troubleshoot > Reset
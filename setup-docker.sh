#!/bin/bash

echo "🐳 Configurando Matrix POC com Docker..."

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Função para logs coloridos
log_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

log_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

log_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

log_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Verificar se Docker está instalado
if ! command -v docker &> /dev/null; then
    log_error "Docker não está instalado. Por favor, instale o Docker primeiro."
    exit 1
fi

# Verificar se Docker Compose está instalado
if ! command -v docker-compose &> /dev/null; then
    log_error "Docker Compose não está instalado. Por favor, instale o Docker Compose primeiro."
    exit 1
fi

log_info "Docker e Docker Compose encontrados!"

# Criar arquivo .env se não existir
if [ ! -f .env ]; then
    log_warning "Arquivo .env não encontrado. Criando com valores padrão..."
    cat > .env << EOF
# Configurações da aplicação
NEXT_PUBLIC_APP_NAME=Matrix
NEXT_PUBLIC_APP_VERSION=1.0.0
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# Configurações de desenvolvimento
NODE_ENV=production
PORT=3000
HOSTNAME=0.0.0.0

# Adicione outras variáveis conforme necessário
EOF
    log_success "Arquivo .env criado!"
else
    log_info "Arquivo .env já existe."
fi

# Parar containers existentes
log_info "Parando containers existentes..."
docker-compose down 2>/dev/null || true

# Limpar builds antigos
log_info "Limpando builds antigos..."
docker system prune -f

# Fazer build da aplicação
log_info "Fazendo build da aplicação..."
docker-compose build --no-cache

if [ $? -eq 0 ]; then
    log_success "Build concluído com sucesso!"
    
    # Iniciar os containers
    log_info "Iniciando containers..."
    docker-compose up -d
    
    if [ $? -eq 0 ]; then
        log_success "Containers iniciados com sucesso!"
        echo ""
        log_info "🚀 Matrix POC está rodando em:"
        echo -e "${GREEN}   Local: http://localhost:3000${NC}"
        echo -e "${GREEN}   Rede:  http://$(hostname -I | awk '{print $1}'):3000${NC}"
        echo ""
        log_info "Para ver os logs: docker-compose logs -f"
        log_info "Para parar: docker-compose down"
    else
        log_error "Falha ao iniciar containers."
        exit 1
    fi
else
    log_error "Falha no build da aplicação."
    exit 1
fi
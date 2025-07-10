# Use Node.js 20 Alpine para uma imagem mais leve
FROM node:20-alpine AS base

# Instalar dependências necessárias para compilação nativa (better-sqlite3)
RUN apk add --no-cache \
    libc6-compat \
    python3 \
    make \
    g++ \
    sqlite \
    curl \
    ca-certificates

# Configurar diretório de trabalho
WORKDIR /app

# Copiar arquivos de dependências
COPY package*.json ./

# Stage para build
FROM base AS builder
WORKDIR /app

# Copiar dependências
COPY package*.json ./

# Copiar código fonte
COPY . .

# Instalar todas as dependências (incluindo devDependencies para o build)
RUN npm ci

# Executar migração se necessário (criar banco SQLite se não existir)
RUN if [ ! -f "./public/matrix.db" ]; then \
        echo "🗄️ Banco não encontrado, executando migração..."; \
        npm run migrate || echo "⚠️ Migração falhou, continuando..."; \
    fi

# Fazer build da aplicação
RUN npm run build

# Stage final para produção
FROM node:20-alpine AS runner
WORKDIR /app

# Instalar dependências para runtime do SQLite
RUN apk add --no-cache \
    libc6-compat \
    sqlite \
    curl

# Criar usuário não-root para segurança
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copiar arquivos públicos (incluindo database)
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Criar diretório .next com permissões corretas
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Copiar apenas arquivos necessários para produção
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Copiar scripts de migração para runtime (caso necessário)
COPY --from=builder --chown=nextjs:nodejs /app/json_to_sqlite_migrator.js ./
COPY --from=builder --chown=nextjs:nodejs /app/matrix_sqlite_schema.sql ./
COPY --from=builder --chown=nextjs:nodejs /app/download-wasm.js ./

# Verificar se banco SQLite existe
RUN ls -la /app/public/ || echo "⚠️ Diretório public não encontrado"

# Mudar para usuário não-root
USER nextjs

# Expor a porta 3000
EXPOSE 3000

# Definir variáveis de ambiente
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Health check específico para SQLite
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/api/health || exit 1

# Comando para iniciar a aplicação
CMD ["node", "server.js"]
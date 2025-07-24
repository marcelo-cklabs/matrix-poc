# Use Node.js 22 Alpine para uma imagem mais leve
FROM node:22-alpine AS base

# Instalar dependências necessárias para Next.js
RUN apk add --no-cache libc6-compat

# Configurar diretório de trabalho
WORKDIR /app

# Copiar arquivos de dependências
COPY package*.json ./

# Instalar dependências de produção
RUN npm ci --only=production && npm cache clean --force

# Stage para build
FROM base AS builder
WORKDIR /app

# Copiar dependências já instaladas
COPY --from=base /app/node_modules ./node_modules
COPY . .

# Instalar todas as dependências (incluindo dev) para o build
RUN npm ci

# Fazer build da aplicação Next.js
RUN npm run build

# Stage final para produção
FROM base AS runner
WORKDIR /app

# Criar usuário não-root para segurança
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copiar arquivos públicos
COPY --from=builder /app/public ./public

# Criar diretório .next com permissões corretas
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Copiar build da aplicação (standalone)
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Mudar para usuário não-root
USER nextjs

# Expor a porta 3000
EXPOSE 3000

# Definir variáveis de ambiente para produção
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"
ENV NEXT_PUBLIC_APP_NAME="Matrix"
ENV NEXT_PUBLIC_APP_VERSION="1.0.0"

# Comando para iniciar a aplicação
CMD ["node", "server.js"]
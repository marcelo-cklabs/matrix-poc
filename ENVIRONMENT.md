# Configuração do Ambiente de Desenvolvimento

## Variáveis de Ambiente

Para configurar o projeto localmente:

1. **Copie o arquivo de exemplo:**
   ```bash
   cp .env.example .env
   ```

2. **Configure suas variáveis:**
   - Edite o arquivo `.env` com suas configurações locais
   - **NUNCA** commite o arquivo `.env` no Git

3. **Variáveis obrigatórias:**
   - `NEXT_PUBLIC_API_URL`: URL da API backend
   - `NEXT_PUBLIC_APP_NAME`: Nome da aplicação
   - `NEXT_PUBLIC_APP_VERSION`: Versão da aplicação

## ⚠️ Segurança

- O arquivo `.env` contém informações sensíveis
- Mantenha sempre o `.env` no `.gitignore`
- Use `.env.example` para documentar variáveis necessárias
- Para produção, configure as variáveis no servidor/plataforma de deploy

## 🔄 Migração (apenas uma vez)

Se você já tem o projeto configurado:

```bash
# Remove .env do tracking (não deleta o arquivo)
git rm --cached .env

# Adiciona as mudanças
git add .gitignore .env.example

# Commit
git commit -m "feat: remove .env tracking and add .env.example"
```

# Mapeamento de Portas - Servidor de Desenvolvimento

## 📊 Organização Atual

| Projeto | DEV | Status |
|---------|-----|--------|
| **Goyaz Web** | 4000 | ✅ Ativo |
| **CKLabs Site** | 5000 | ✅ Ativo |  
| **Maplebear MVC** | 4010 | ✅ Ativo |
| **Matrix POC** | 4020 | ✅ Ativo |

## 🌐 URLs de Acesso

### Desenvolvimento
- Goyaz: http://localhost:4000
- CKLabs: http://localhost:5000  
- Maplebear: http://localhost:4010
- **Matrix POC: http://localhost:4020**

### Rede Local
- Goyaz: http://192.168.1.194:4000
- CKLabs: http://192.168.1.194:5000
- Maplebear: http://192.168.1.194:4010
- **Matrix POC: http://192.168.1.194:4020**

## 📋 Container Naming Convention

```
{projeto}-dev
```

Exemplos:
- `goyaz-web-dev`
- `cklabs-site-dev` 
- `maplebear-mvc-dev`
- `matrix-poc-dev`

## 🔍 Comandos de Troubleshooting

```powershell
# Ver container do Matrix POC
docker ps --filter "name=matrix-poc-dev"

# Ver logs
docker logs matrix-poc-dev -f

# Reiniciar container
docker restart matrix-poc-dev

# Health check manual
curl http://localhost:4020/api/health
```

## ⚠️ Porta 6000 - Problema Resolvido

A porta **6000** é bloqueada pelos navegadores (Chrome, Firefox) por questões de segurança, causando erro **ERR_UNSAFE_PORT**.

**Solução aplicada:**
- ❌ Porta 6000 (bloqueada pelos navegadores)
- ✅ Porta 4020 (segura e funcional)

## 🔧 Configuração Atual

O Matrix POC usa a porta **4020** automaticamente através do pipeline CI/CD. Nenhuma intervenção manual é necessária.

**Funcionamento:**
1. ✅ Pipeline para automaticamente o container antigo
2. ✅ Inicia novo container na porta 4020
3. ✅ Totalemente automático, sem necessidade de scripts manuais

## 📚 Referências

### Portas Bloqueadas por Navegadores
Algumas portas são consideradas "unsafe" por Chrome/Firefox:
- 6000 (X11)
- 6666, 6667, 6668, 6669 (IRC)
- 25 (SMTP)
- 143 (IMAP)
- E outras...

### Portas Seguras para Desenvolvimento Web
- 3000-3999 (Node.js padrão)
- 4000-4999 (Desenvolvimento web)
- 5000-5999 (Flask, outros frameworks)
- 8000-8999 (HTTP alternativo)

---

*Desenvolvimento local continua usando porta 3000 internamente. O servidor CI/CD mapeia para porta 4020 externa.*
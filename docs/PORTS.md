# Mapeamento de Portas - Servidor de Desenvolvimento

## 📊 Organização Atual

| Projeto | DEV | Status |
|---------|-----|--------|
| **Goyaz Web** | 4000 | ✅ Ativo |
| **CKLabs Site** | 5000 | ✅ Ativo |  
| **Maplebear MVC** | 4010 | ✅ Ativo |
| **Matrix POC** | 6000 | 🆕 Novo |

## 🌐 URLs de Acesso

### Desenvolvimento
- Goyaz: http://localhost:4000
- CKLabs: http://localhost:5000  
- Maplebear: http://localhost:4010
- **Matrix POC: http://localhost:6000** 🆕

## 📋 Container Naming Convention

```
{projeto}-dev
```

Exemplos:
- `goyaz-web-dev`
- `cklabs-site-dev` 
- `maplebear-mvc-dev`
- `matrix-poc-dev` 🆕

## 🔍 Comandos de Troubleshooting

```powershell
# Ver container do Matrix POC
docker ps --filter "name=matrix-poc-dev"

# Ver logs
docker logs matrix-poc-dev -f

# Reiniciar container
docker restart matrix-poc-dev

# Health check manual
curl http://localhost:6000/api/health
```

## ⚠️ Configuração Atual

O Matrix POC usa a porta **6000** automaticamente através do pipeline CI/CD. Nenhuma intervenção manual é necessária.

**Funcionamento:**
1. ✅ Pipeline para automaticamente o container antigo na porta 3000
2. ✅ Inicia novo container na porta 6000
3. ✅ Totalmente automático, sem necessidade de scripts manuais

---

*Desenvolvimento local continua usando porta 3000. Apenas o servidor CI/CD usa porta 6000.*

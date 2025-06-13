# Configuração para Azure App Service

## Estrutura necessária para o deployment:

```
matrix-poc/
├── src/
├── data/              # ← Pasta de dados (INCLUIR NO BUILD)
│   ├── clientes.json
│   ├── estabelecimentos.json
│   ├── equipamentos.json
│   ├── perfis.json
│   ├── suites.json
│   └── tipos_de_equipamento.json
├── package.json
├── next.config.mjs
└── ...
```

## Notas importantes para deployment:

1. **A pasta `data/` deve estar na raiz do projeto** (mesmo nível do package.json)
2. **process.cwd() no Azure aponta para a raiz do projeto**
3. **Os arquivos JSON são lidos usando caminhos relativos à raiz**

## Commands para build no Azure:

```bash
npm install
npm run build
npm start
```

## Variáveis de ambiente no Azure:

- `PORT`: Definida automaticamente pelo Azure
- `NODE_ENV`: production

#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Função para remover diretórios recursivamente
function removeDirectory(dirPath) {
  try {
    if (fs.existsSync(dirPath)) {
      const files = fs.readdirSync(dirPath);
      files.forEach(file => {
        const filePath = path.join(dirPath, file);
        if (fs.statSync(filePath).isDirectory()) {
          removeDirectory(filePath);
        } else {
          fs.unlinkSync(filePath);
        }
      });
      fs.rmdirSync(dirPath);
      console.log(`✅ Diretório removido: ${dirPath}`);
    }
  } catch (error) {
    console.error(`❌ Erro ao remover ${dirPath}:`, error.message);
  }
}

// Pastas para remover
const pathsToRemove = [
  'src/app/clientes/[id]/unidades',
  'src/app/clientes/unidades', 
  'src/app/grupos-empresariais/[id]/unidades',
  'src/app/unidades-operacionais',
  'src/app/api/unidades-operacionais',
  'src/components/unidades'
];

console.log('🧹 Removendo pastas da estrutura antiga...\n');

pathsToRemove.forEach(pathToRemove => {
  const fullPath = path.join(__dirname, pathToRemove);
  removeDirectory(fullPath);
});

console.log('\n✅ Limpeza concluída!');
console.log('🎯 Estrutura agora é: Cliente → Suítes → Equipamentos');

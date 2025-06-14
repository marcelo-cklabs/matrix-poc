// Script para baixar sql-wasm.wasm para desenvolvimento local
const fs = require('fs');
const https = require('https');
const path = require('path');

const url = 'https://sql.js.org/dist/sql-wasm.wasm';
const dest = path.join(__dirname, 'public', 'sql-wasm.wasm');

console.log('Baixando sql-wasm.wasm...');

const file = fs.createWriteStream(dest);
https.get(url, (response) => {
  response.pipe(file);
  file.on('finish', () => {
    file.close();
    console.log('✅ sql-wasm.wasm baixado com sucesso!');
  });
}).on('error', (err) => {
  fs.unlink(dest, () => {}); // Delete the file async
  console.error('❌ Erro ao baixar sql-wasm.wasm:', err.message);
});

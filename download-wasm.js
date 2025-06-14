// Script melhorado para baixar sql-wasm.wasm para desenvolvimento local
const fs = require('fs');
const https = require('https');
const path = require('path');

const url = 'https://sql.js.org/dist/sql-wasm.wasm';
const publicDir = path.join(__dirname, 'public');
const dest = path.join(publicDir, 'sql-wasm.wasm');

// Verificar se já existe e está correto
function checkExistingFile() {
  if (fs.existsSync(dest)) {
    const stats = fs.statSync(dest);
    // Verificar se o arquivo tem um tamanho razoável (> 100KB)
    if (stats.size > 100000) {
      console.log('✅ sql-wasm.wasm já existe e parece válido!');
      console.log(`📁 Localização: ${dest}`);
      console.log(`📊 Tamanho: ${(stats.size / 1024).toFixed(2)} KB`);
      return true;
    } else {
      console.log('⚠️  Arquivo sql-wasm.wasm existe mas parece corrompido, baixando novamente...');
      fs.unlinkSync(dest);
    }
  }
  return false;
}

// Criar diretório public se não existir
function ensurePublicDir() {
  if (!fs.existsSync(publicDir)) {
    console.log('📁 Criando diretório public...');
    fs.mkdirSync(publicDir, { recursive: true });
  }
}

// Baixar arquivo com retry
function downloadWithRetry(retries = 3) {
  return new Promise((resolve, reject) => {
    console.log(`🌐 Baixando sql-wasm.wasm (tentativa ${4 - retries}/3)...`);
    console.log(`📍 URL: ${url}`);
    console.log(`📁 Destino: ${dest}`);
    
    const file = fs.createWriteStream(dest);
    
    const request = https.get(url, (response) => {
      if (response.statusCode !== 200) {
        file.close();
        fs.unlink(dest, () => {});
        reject(new Error(`HTTP ${response.statusCode}: ${response.statusMessage}`));
        return;
      }
      
      console.log(`📦 Tamanho do arquivo: ${response.headers['content-length']} bytes`);
      
      response.pipe(file);
      
      file.on('finish', () => {
        file.close();
        
        // Verificar se o download foi bem-sucedido
        const stats = fs.statSync(dest);
        if (stats.size > 100000) {
          console.log('✅ sql-wasm.wasm baixado com sucesso!');
          console.log(`📊 Tamanho final: ${(stats.size / 1024).toFixed(2)} KB`);
          resolve();
        } else {
          fs.unlink(dest, () => {});
          reject(new Error('Arquivo baixado parece estar corrompido (muito pequeno)'));
        }
      });
      
      file.on('error', (err) => {
        file.close();
        fs.unlink(dest, () => {});
        reject(err);
      });
    });
    
    request.on('error', (err) => {
      file.close();
      fs.unlink(dest, () => {});
      reject(err);
    });
    
    request.setTimeout(30000, () => {
      request.destroy();
      file.close();
      fs.unlink(dest, () => {});
      reject(new Error('Timeout ao baixar arquivo'));
    });
  }).catch((error) => {
    if (retries > 0) {
      console.log(`❌ Erro: ${error.message}`);
      console.log(`🔄 Tentando novamente... (${retries} tentativas restantes)`);
      return new Promise(resolve => setTimeout(resolve, 2000))
        .then(() => downloadWithRetry(retries - 1));
    } else {
      throw error;
    }
  });
}

// Função principal
async function main() {
  try {
    console.log('🚀 Iniciando setup do sql-wasm.wasm...');
    
    // Verificar se já existe
    if (checkExistingFile()) {
      return;
    }
    
    // Garantir que o diretório public existe
    ensurePublicDir();
    
    // Baixar arquivo
    await downloadWithRetry();
    
    console.log('');
    console.log('🎉 Setup concluído com sucesso!');
    console.log('💡 O arquivo sql-wasm.wasm está pronto para uso.');
    
  } catch (error) {
    console.error('');
    console.error('❌ Erro ao configurar sql-wasm.wasm:', error.message);
    console.error('');
    console.error('🛠️  Soluções possíveis:');
    console.error('   1. Verificar conexão com a internet');
    console.error('   2. Tentar executar o comando novamente');
    console.error('   3. Baixar manualmente de: https://sql.js.org/dist/sql-wasm.wasm');
    console.error('   4. Colocar o arquivo na pasta public/ do projeto');
    console.error('');
    process.exit(1);
  }
}

// Executar apenas se chamado diretamente
if (require.main === module) {
  main();
}

module.exports = { main, checkExistingFile };

#!/usr/bin/env node

// Script para executar a migração SQLite corrigida
console.log('🚀 Executando migração SQLite corrigida...');
console.log('📁 Dados JSON: C:\\dev\\matrix-poc\\public\\data');
console.log('🗄️ Banco SQLite: C:\\dev\\matrix-poc\\public\\matrix.db');
console.log('');

const MatrixMigrator = require('./json_to_sqlite_migrator.js');

async function executarMigracao() {
  try {
    const dataDir = 'C:\\dev\\matrix-poc\\public\\data';
    const dbPath = 'C:\\dev\\matrix-poc\\public\\matrix.db';
    
    const migrator = new MatrixMigrator(dataDir, dbPath);
    await migrator.migrate();
    
    console.log('');
    console.log('🎉 Migração concluída com sucesso!');
    console.log('');
    console.log('✅ Correções aplicadas:');
    console.log('   - tipos_suite → categoria_suite');
    console.log('   - tipo_suite_id → categoria_id');
    console.log('   - Migração de propriedade "categoria" das suítes');
    console.log('   - APIs atualizadas para nova estrutura');
    console.log('');
    console.log('🔄 Próximos passos:');
    console.log('   1. Execute: npm run dev');
    console.log('   2. Teste: http://localhost:3000/api/test-db');
    console.log('   3. Dashboard: http://localhost:3000');
    console.log('');
    
  } catch (error) {
    console.error('❌ Erro na migração:', error.message);
    process.exit(1);
  }
}

// Executar migração
executarMigracao();

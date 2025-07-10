// init-database.js
// Script para inicializar o banco SQLite no Docker

const fs = require('fs');
const path = require('path');

async function initializeDatabase() {
  console.log('🗄️ Inicializando banco de dados SQLite...');
  
  const dbPath = path.join(process.cwd(), 'public', 'matrix.db');
  const dataDir = path.join(process.cwd(), 'public', 'data');
  const schemaPath = path.join(process.cwd(), 'matrix_sqlite_schema.sql');
  
  // Verificar se o banco já existe
  if (fs.existsSync(dbPath)) {
    console.log('✅ Banco SQLite já existe:', dbPath);
    
    // Verificar se tem dados
    try {
      const Database = require('better-sqlite3');
      const db = new Database(dbPath, { readonly: true });
      
      const tables = db.prepare(`
        SELECT name FROM sqlite_master 
        WHERE type='table' AND name NOT LIKE 'sqlite_%'
      `).all();
      
      console.log('📋 Tabelas encontradas:', tables.map(t => t.name));
      
      if (tables.length > 0) {
        // Verificar se tem dados nas tabelas principais
        const clientes = db.prepare('SELECT COUNT(*) as count FROM clientes').get();
        const equipamentos = db.prepare('SELECT COUNT(*) as count FROM equipamentos').get();
        
        console.log(`📊 Dados existentes - Clientes: ${clientes.count}, Equipamentos: ${equipamentos.count}`);
        
        if (clientes.count > 0 || equipamentos.count > 0) {
          console.log('✅ Banco com dados encontrado, usando existente');
          db.close();
          return true;
        }
      }
      
      db.close();
    } catch (error) {
      console.log('⚠️ Erro ao verificar banco existente:', error.message);
    }
  }
  
  // Verificar se existem dados JSON para migrar
  if (fs.existsSync(dataDir)) {
    console.log('📁 Diretório de dados encontrado, executando migração...');
    
    try {
      // Importar e executar o migrador
      const MatrixMigrator = require('./json_to_sqlite_migrator.js');
      const migrator = new MatrixMigrator(dataDir, dbPath);
      await migrator.migrate();
      
      console.log('✅ Migração concluída com sucesso');
      return true;
    } catch (error) {
      console.error('❌ Erro na migração:', error);
      return false;
    }
  }
  
  // Criar banco vazio com schema se não há dados JSON
  if (fs.existsSync(schemaPath)) {
    console.log('📋 Criando banco vazio com schema...');
    
    try {
      const Database = require('better-sqlite3');
      const db = new Database(dbPath);
      
      const schema = fs.readFileSync(schemaPath, 'utf8');
      db.exec(schema);
      
      console.log('✅ Banco criado com schema');
      
      // Inserir dados básicos mínimos para o sistema funcionar
      await insertMinimalData(db);
      
      db.close();
      return true;
    } catch (error) {
      console.error('❌ Erro ao criar banco:', error);
      return false;
    }
  }
  
  console.log('⚠️ Nenhuma fonte de dados encontrada');
  return false;
}

async function insertMinimalData(db) {
  console.log('🌱 Inserindo dados mínimos...');
  
  try {
    // Cliente padrão
    db.prepare(`
      INSERT INTO clientes (id, cadastro_padrao, descricao, identificacao, nome)
      VALUES (1, 1, 'Cliente Demo', 'DEMO001', 'Ecxus Demo')
    `).run();
    
    // Estabelecimento padrão
    db.prepare(`
      INSERT INTO estabelecimentos (id, cliente_id, nome, full_name)
      VALUES (1, 1, 'Estabelecimento Demo', 'Estabelecimento Demo - Matrix POC')
    `).run();
    
    // Tipo de equipamento padrão
    db.prepare(`
      INSERT INTO tipos_equipamento (id, descricao, cadastro_padrao)
      VALUES (1, 'AR Condicionado', 1), (2, 'Central de Controle', 1)
    `).run();
    
    // Categoria de suíte padrão
    db.prepare(`
      INSERT INTO categoria_suite (id, descricao, cadastro_padrao)
      VALUES (1, 'Standard', 1), (2, 'Premium', 1)
    `).run();
    
    // Algumas suítes demo
    db.prepare(`
      INSERT INTO suites (id, estabelecimento_id, categoria_id, descricao)
      VALUES 
        (1, 1, 1, 'Suíte 101'),
        (2, 1, 1, 'Suíte 102'),
        (3, 1, 2, 'Suíte Premium 201')
    `).run();
    
    // Alguns equipamentos demo
    db.prepare(`
      INSERT INTO equipamentos (id, nome, mac_address, tipo_equipamento_id, estabelecimento_id, livre)
      VALUES 
        (1, 'AR Suite 101', '00:11:22:33:44:55', 1, 1, 0),
        (2, 'AR Suite 102', '00:11:22:33:44:56', 1, 1, 1),
        (3, 'Central Principal', '00:11:22:33:44:57', 2, 1, 0)
    `).run();
    
    // Alguns chamados demo
    db.prepare(`
      INSERT INTO chamados (cliente_id, estabelecimento_id, suite_id, titulo, descricao, status, prioridade)
      VALUES 
        (1, 1, 1, 'Problema no AR', 'Ar condicionado não está resfriando adequadamente', 'aberto', 'media'),
        (1, 1, 2, 'TV sem sinal', 'Televisão não está recebendo sinal', 'em_andamento', 'baixa'),
        (1, 1, 3, 'Falha na central', 'Central de controle apresenta instabilidade', 'fechado', 'alta')
    `).run();
    
    console.log('✅ Dados mínimos inseridos');
  } catch (error) {
    console.error('❌ Erro ao inserir dados mínimos:', error);
    throw error;
  }
}

// Função para verificar saúde do banco
async function checkDatabaseHealth() {
  const dbPath = path.join(process.cwd(), 'public', 'matrix.db');
  
  if (!fs.existsSync(dbPath)) {
    console.log('❌ Banco de dados não encontrado');
    return false;
  }
  
  try {
    const Database = require('better-sqlite3');
    const db = new Database(dbPath, { readonly: true });
    
    // Teste básico
    const test = db.prepare('SELECT 1 as test').get();
    
    // Verificar tabelas principais
    const tables = ['clientes', 'estabelecimentos', 'equipamentos', 'suites', 'chamados'];
    for (const table of tables) {
      const count = db.prepare(`SELECT COUNT(*) as count FROM ${table}`).get();
      console.log(`📊 ${table}: ${count.count} registros`);
    }
    
    db.close();
    console.log('✅ Banco de dados saudável');
    return true;
  } catch (error) {
    console.error('❌ Erro na verificação do banco:', error);
    return false;
  }
}

// Executar se for chamado diretamente
if (require.main === module) {
  initializeDatabase()
    .then(success => {
      if (success) {
        return checkDatabaseHealth();
      }
      process.exit(1);
    })
    .then(healthy => {
      if (healthy) {
        console.log('🚀 Database inicializado e pronto para uso');
        process.exit(0);
      } else {
        console.log('❌ Database com problemas');
        process.exit(1);
      }
    })
    .catch(error => {
      console.error('💥 Erro fatal:', error);
      process.exit(1);
    });
}

module.exports = {
  initializeDatabase,
  checkDatabaseHealth
};
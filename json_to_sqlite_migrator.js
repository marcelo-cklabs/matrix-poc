// migrate-json-to-sqlite.js
// Script para migrar dados JSON do Matrix para SQLite

const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

class MatrixMigrator {
  constructor(dataDir, dbPath) {
    this.dataDir = dataDir;
    
    // Remover banco existente se houver
    if (fs.existsSync(dbPath)) {
      fs.unlinkSync(dbPath);
      console.log('🗑️ Banco anterior removido');
    }
    
    this.db = new Database(dbPath);
    this.db.pragma('journal_mode = WAL');
    this.db.pragma('foreign_keys = OFF'); // Desabilitar FK durante migração
    console.log('🗄️ Banco SQLite inicializado');
  }

  async migrate() {
    console.log('🚀 Iniciando migração dos dados...');
    
    try {
      // 1. Criar schema
      await this.createSchema();
      
      // 2. Migrar em ordem de dependência
      await this.migrateClientes();
      await this.migrateTiposEquipamento();
      await this.migrateEstabelecimentos();
      await this.migrateFamiliasFirmware();
      await this.migrateFirmwares();
      await this.migrateModelos();
      await this.migrateEquipamentos();
      await this.migrateCategoriaSuite();  // CORRIGIDO: era migrateTiposSuite
      await this.migrateSuites();
      await this.migrateAssociacoes();
      await this.migratePerfis();
      await this.generateMockChamados();
      
      console.log('✅ Migração concluída com sucesso!');
      this.printStatistics();
      this.checkDataIntegrity();
      
    } catch (error) {
      console.error('❌ Erro na migração:', error.message);
      console.error('Stack trace:', error.stack);
    } finally {
      this.db.close();
    }
  }

  createSchema() {
    console.log('📋 Criando schema do banco...');
    
    // Carregar schema do arquivo SQL
    const schemaPath = path.join(__dirname, 'matrix_sqlite_schema.sql');
    if (!fs.existsSync(schemaPath)) {
      throw new Error(`Arquivo de schema não encontrado: ${schemaPath}`);
    }
    
    const schemaSQL = fs.readFileSync(schemaPath, 'utf8');
    this.db.exec(schemaSQL);
    console.log('✅ Schema criado');
  }

  loadJSON(filename) {
    const filePath = path.join(this.dataDir, filename);
    if (!fs.existsSync(filePath)) {
      console.warn(`⚠️ Arquivo não encontrado: ${filename}`);
      return [];
    }
    
    console.log(`📖 Carregando ${filename}...`);
    try {
      const data = fs.readFileSync(filePath, 'utf8');
      const parsed = JSON.parse(data);
      console.log(`  ℹ️ ${parsed.length} registros encontrados`);
      return parsed;
    } catch (error) {
      console.error(`❌ Erro ao parsear ${filename}:`, error.message);
      return [];
    }
  }

  migrateClientes() {
    const clientes = this.loadJSON('clientes.json');
    if (!clientes.length) return;

    const stmt = this.db.prepare(`
      INSERT OR REPLACE INTO clientes (
        id, cadastro_padrao, descricao, identificacao, nome, 
        telefone, endereco, data_criacao, ultima_alteracao, 
        criado_por, alterado_por
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const transaction = this.db.transaction((clientes) => {
      for (const cliente of clientes) {
        stmt.run(
          cliente.id,
          cliente.cadastroPadrao ? 1 : 0,
          cliente.descricao || '',
          cliente.identificacao || '',
          cliente.nome || '',
          cliente.telefone || '',
          cliente.endereco || '',
          cliente.dataCriacao || null,
          cliente.ultimaAlteracao || null,
          cliente.criadoPor || '',
          cliente.alteradoPor || ''
        );
      }
    });

    transaction(clientes);
    console.log(`✅ ${clientes.length} clientes migrados`);
  }

  migrateTiposEquipamento() {
    const tipos = this.loadJSON('tipos_de_equipamento.json');
    if (!tipos.length) return;

    const stmt = this.db.prepare(`
      INSERT OR REPLACE INTO tipos_equipamento (
        id, central, cadastro_padrao, descricao, 
        data_criacao, ultima_alteracao, criado_por, alterado_por
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const transaction = this.db.transaction((tipos) => {
      for (const tipo of tipos) {
        stmt.run(
          tipo.id,
          tipo.central ? 1 : 0,
          tipo.cadastroPadrao ? 1 : 0,
          tipo.descricao || '',
          tipo.dataCriacao || null,
          tipo.ultimaAlteracao || null,
          tipo.criadoPor || '',
          tipo.alteradoPor || ''
        );
      }
    });

    transaction(tipos);
    console.log(`✅ ${tipos.length} tipos de equipamento migrados`);
  }

  migrateEstabelecimentos() {
    const estabelecimentos = this.loadJSON('estabelecimentos.json');
    if (!estabelecimentos.length) return;

    const stmt = this.db.prepare(`
      INSERT OR REPLACE INTO estabelecimentos (
        id, service_token, cliente_id, full_name, token_discord,
        nome, telefone, endereco, ativo, mascara_de_rede, gateway,
        dns_primario, dns_secundario, mac_address, prefixo_bluetooth,
        ip_plexter2, porta_http_plexter2, ip_plexter3, porta_http_plexter3,
        ip_energy, porta_http_energy, porta_https_energy,
        ip_automo, porta_http_automo, qr_code_wifi, qr_code_cardapio,
        qr_code_pwa, rip, rp, setor, monitoramento,
        data_criacao, ultima_alteracao, criado_por, alterado_por
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const transaction = this.db.transaction((estabelecimentos) => {
      for (const est of estabelecimentos) {
        stmt.run(
          est.id,
          est.serviceToken || '',
          est.clienteId,
          est.fullName || '',
          est.tokenDiscord || '',
          est.nome || '',
          est.telefone || '',
          est.endereco || '',
          est.ativo !== false ? 1 : 0,
          est.mascaraDeRede || '',
          est.gateway || '',
          est.dnsPrimario || '',
          est.dnsSecundario || '',
          est.macAddress || '',
          est.prefixoBluetooth || '',
          est.iP_Plexter2 || '',
          est.portaHTTP_Plexter2 || '',
          est.iP_Plexter3 || '',
          est.portaHTTP_Plexter3 || '',
          est.iP_Energy || '',
          est.portaHTTP_Energy || '',
          est.portaHTTPS_Energy || '',
          est.iP_Automo || '',
          est.portaHTTP_Automo || '',
          est.qrCodeWifi || '',
          est.qrCodeCardapio || '',
          est.qrCodePwa || '',
          est.rip || '',
          est.rp || '',
          est.setor ? 1 : 0,
          est.monitoramento ? 1 : 0,
          est.dataCriacao || null,
          est.ultimaAlteracao || null,
          est.criadoPor || '',
          est.alteradoPor || ''
        );
      }
    });

    transaction(estabelecimentos);
    console.log(`✅ ${estabelecimentos.length} estabelecimentos migrados`);
  }

  migrateEquipamentos() {
    const equipamentos = this.loadJSON('equipamentos.json');
    if (!equipamentos.length) return;

    // Primeiro migrar famílias de firmware e firmwares se existirem nos dados
    const stmtFamilia = this.db.prepare(`
      INSERT OR IGNORE INTO familias_firmware (id, descricao, tipo_equipamento_id)
      VALUES (?, ?, ?)
    `);

    const stmtFirmware = this.db.prepare(`
      INSERT OR IGNORE INTO firmwares (id, descricao, nome_arquivo, ativo, familia_firmware_id, tipo_firmware, full_name)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const stmtModelo = this.db.prepare(`
      INSERT OR IGNORE INTO modelos (id, descricao, qtde_io)
      VALUES (?, ?, ?)
    `);

    const stmtEquipamento = this.db.prepare(`
      INSERT OR REPLACE INTO equipamentos (
        id, full_name, cadastro_padrao, nome, mac_address,
        boot_loader, tcp_ip, rs485, audio, qtde_entradas, qtde_saidas,
        qtde_reles, qtde_pwm, sinaleiro, firmware_id, modelo_id,
        tipo_equipamento_id, estabelecimento_id, ar_id, tv_te_id,
        nome_id, cenario_id, principal2_id, tipo_som, tipo_portao,
        defeito, livre, funcao_ar, funcao_tv,
        data_criacao, ultima_alteracao, criado_por, alterado_por
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const transaction = this.db.transaction((equipamentos) => {
      for (const eq of equipamentos) {
        // Inserir família de firmware se existir
        if (eq.firmware?.familiaFirmware) {
          stmtFamilia.run(
            eq.firmware.familiaFirmware.id || Math.floor(Math.random() * 1000000),
            eq.firmware.familiaFirmware.descricao || '',
            eq.firmware.familiaFirmware.tipoEquipamentoId || null
          );
        }

        // Inserir firmware se existir
        if (eq.firmware) {
          stmtFirmware.run(
            eq.firmwareId || Math.floor(Math.random() * 1000000),
            eq.firmware.descricao || '',
            eq.firmware.nomeArquivo || '',
            eq.firmware.ativo !== false ? 1 : 0,
            eq.firmware.familiaFirmware?.id || null,
            eq.firmware.tipoFirmware || 1,
            eq.firmware.fullName || ''
          );
        }

        // Inserir modelo se existir
        if (eq.modelo) {
          stmtModelo.run(
            eq.modeloId || Math.floor(Math.random() * 1000000),
            eq.modelo.descricao || '',
            eq.modelo.qtdeIo || 0
          );
        }

        // Inserir equipamento
        stmtEquipamento.run(
          eq.id,
          eq.fullName || '',
          eq.cadastroPadrao ? 1 : 0,
          eq.nome || '',
          eq.macAddress || '',
          eq.bootLoader || '',
          eq.tcpIp || '',
          eq.rs485 || '',
          eq.audio || '',
          eq.qtdeEntradas || '',
          eq.qtdeSaidas || '',
          eq.qtdeReles || '',
          eq.qtdePwm || '',
          eq.sinaleiro || '',
          eq.firmwareId || null,
          eq.modeloId || null,
          eq.tipoEquipamentoId || null,
          eq.estabelecimentoId || null,
          eq.arId || null,
          eq.tvTeId || null,
          eq.nomeId || null,
          eq.cenarioId || null,
          eq.principal2Id || null,
          eq.tipoSom || '',
          eq.tipoPortao || '',
          eq.defeito ? 1 : 0,
          eq.livre !== false ? 1 : 0,  // Padrão true se não especificado
          eq.funcaoAR || '',
          eq.funcaoTV || '',
          eq.dataCriacao || null,
          eq.ultimaAlteracao || null,
          eq.criadoPor || '',
          eq.alteradoPor || ''
        );
      }
    });

    transaction(equipamentos);
    console.log(`✅ ${equipamentos.length} equipamentos migrados`);
  }

  // CORRIGIDO: Migrar categoria_suite (era migrateTiposSuite)
  migrateCategoriaSuite() {
    const suites = this.loadJSON('suites.json');
    if (!suites.length) return;

    console.log('📋 Migrando categorias de suíte...');

    // Extrair categorias únicas das suítes
    const categoriasMap = new Map();
    
    for (const suite of suites) {
      if (suite.categoria && suite.categoria.id) {
        categoriasMap.set(suite.categoria.id, suite.categoria);
      }
    }

    if (categoriasMap.size === 0) {
      console.log('⚠️ Nenhuma categoria encontrada nas suítes');
      return;
    }

    const stmt = this.db.prepare(`
      INSERT OR REPLACE INTO categoria_suite (
        id, cadastro_padrao, descricao, estabelecimento_id,
        data_criacao, ultima_alteracao, criado_por, alterado_por
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const transaction = this.db.transaction((categorias) => {
      for (const categoria of categorias) {
        stmt.run(
          categoria.id,
          categoria.cadastroPadrao ? 1 : 0,
          categoria.descricao || '',
          categoria.estabelecimentoId || null,
          categoria.dataCriacao || null,
          categoria.ultimaAlteracao || null,
          categoria.criadoPor || '',
          categoria.alteradoPor || ''
        );
      }
    });

    const categoriasArray = Array.from(categoriasMap.values());
    transaction(categoriasArray);
    console.log(`✅ ${categoriasArray.length} categorias de suíte migradas`);
  }

  // CORRIGIDO: Usar categoria_id (era tipo_suite_id)
  migrateSuites() {
    const suites = this.loadJSON('suites.json');
    if (!suites.length) return;

    const stmt = this.db.prepare(`
      INSERT OR REPLACE INTO suites (
        id, estabelecimento_id, categoria_id, descricao, ativo,
        data_criacao, ultima_alteracao, criado_por, alterado_por
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const transaction = this.db.transaction((suites) => {
      for (const suite of suites) {
        stmt.run(
          suite.id,
          suite.estabelecimentoId,
          suite.categoriaId || null,  // CORRIGIDO: era suite.tipoSuite?.id
          suite.descricao || '',      // CORRIGIDO: usar descricao da suite
          suite.ativo !== false ? 1 : 0,
          suite.dataCriacao || null,
          suite.ultimaAlteracao || null,
          suite.criadoPor || '',
          suite.alteradoPor || ''
        );
      }
    });

    transaction(suites);
    console.log(`✅ ${suites.length} suítes migradas`);
  }

  migratePerfis() {
    const perfis = this.loadJSON('perfis.json');
    if (!perfis.length) return;

    const stmt = this.db.prepare(`
      INSERT OR REPLACE INTO perfis (
        id, cadastro_padrao, descricao, funcionalidades,
        data_criacao, ultima_alteracao, criado_por, alterado_por
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const transaction = this.db.transaction((perfis) => {
      for (const perfil of perfis) {
        stmt.run(
          perfil.id,
          perfil.cadastroPadrao ? 1 : 0,
          perfil.descricao || '',
          JSON.stringify(perfil.funcionalidades || null),
          perfil.dataCriacao || null,
          perfil.ultimaAlteracao || null,
          perfil.criadoPor || '',
          perfil.alteradoPor || ''
        );
      }
    });

    transaction(perfis);
    console.log(`✅ ${perfis.length} perfis migrados`);
  }

  // Métodos vazios para os não implementados (dados serão tratados nos equipamentos)
  migrateFamiliasFirmware() {
    console.log('🔄 Famílias de firmware serão migradas com os equipamentos');
  }

  migrateFirmwares() {
    console.log('🔄 Firmwares serão migrados com os equipamentos');
  }

  migrateModelos() {
    console.log('🔄 Modelos serão migrados com os equipamentos');
  }

  migrateAssociacoes() {
    console.log('🔄 Associações serão criadas baseadas no campo livre dos equipamentos');
    
    // Criar associações para equipamentos que não estão livres
    const equipamentosAssociados = this.db.prepare(`
      SELECT id FROM equipamentos WHERE livre = FALSE
    `).all();

    if (equipamentosAssociados.length === 0) {
      console.log('⚠️ Nenhum equipamento associado encontrado');
      return;
    }

    // Buscar suítes disponíveis
    const suites = this.db.prepare('SELECT id FROM suites ORDER BY id').all();
    
    if (suites.length === 0) {
      console.log('⚠️ Nenhuma suíte encontrada para associações');
      return;
    }

    const stmt = this.db.prepare(`
      INSERT OR IGNORE INTO equipamento_suite (equipamento_id, suite_id)
      VALUES (?, ?)
    `);

    let associacoesCriadas = 0;
    for (const eq of equipamentosAssociados) {
      // Associar a uma suíte aleatória (simulação)
      const suiteAleatoria = suites[Math.floor(Math.random() * suites.length)];
      try {
        stmt.run(eq.id, suiteAleatoria.id);
        associacoesCriadas++;
      } catch (error) {
        // Ignorar erros de duplicação
      }
    }

    console.log(`✅ ${associacoesCriadas} associações criadas`);
  }

  generateMockChamados() {
    console.log('🎭 Gerando chamados fictícios...');
    
    const clientes = this.db.prepare('SELECT id FROM clientes').all();
    const estabelecimentos = this.db.prepare('SELECT id, cliente_id FROM estabelecimentos').all();
    
    if (estabelecimentos.length === 0) {
      console.log('⚠️ Nenhum estabelecimento encontrado, pulando geração de chamados');
      return;
    }
    
    const stmt = this.db.prepare(`
      INSERT INTO chamados (cliente_id, estabelecimento_id, titulo, descricao, status, prioridade)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const titulos = [
      'Problema na TV da suíte',
      'Ar condicionado não liga',
      'Central sem comunicação',
      'Falha no sistema de áudio',
      'Equipamento com defeito',
      'Rede sem conexão',
      'Atualização de firmware'
    ];

    const status = ['aberto', 'em_andamento', 'fechado'];
    const prioridades = ['baixa', 'media', 'alta', 'critica'];

    for (let i = 0; i < 50; i++) {
      const est = estabelecimentos[Math.floor(Math.random() * estabelecimentos.length)];
      stmt.run(
        est.cliente_id,
        est.id,
        titulos[Math.floor(Math.random() * titulos.length)],
        'Descrição detalhada do problema reportado pelo cliente.',
        status[Math.floor(Math.random() * status.length)],
        prioridades[Math.floor(Math.random() * prioridades.length)]
      );
    }

    console.log('✅ Chamados fictícios gerados');
  }

  printStatistics() {
    console.log('\n📊 Estatísticas da migração:');
    
    const stats = [
      { table: 'clientes', desc: 'Clientes' },
      { table: 'estabelecimentos', desc: 'Estabelecimentos' },
      { table: 'equipamentos', desc: 'Equipamentos' },
      { table: 'categoria_suite', desc: 'Categorias de Suíte' },  // CORRIGIDO
      { table: 'suites', desc: 'Suítes' },
      { table: 'equipamento_suite', desc: 'Associações' },
      { table: 'chamados', desc: 'Chamados' }
    ];

    stats.forEach(({ table, desc }) => {
      const count = this.db.prepare(`SELECT COUNT(*) as total FROM ${table}`).get().total;
      console.log(`  ${desc}: ${count.toLocaleString()}`);
    });

    // Estatísticas especiais
    const orfaos = this.db.prepare('SELECT COUNT(*) as total FROM equipamentos WHERE livre = TRUE').get().total;
    const abertos = this.db.prepare("SELECT COUNT(*) as total FROM chamados WHERE status = 'aberto'").get().total;
    
    console.log(`  Equipamentos órfãos: ${orfaos}`);
    console.log(`  Chamados abertos: ${abertos}`);
  }

  checkDataIntegrity() {
    console.log('\n🔍 Verificando integridade dos dados:');
    
    // Verificar equipamentos com estabelecimentos inexistentes
    const equipamentosSemEstabelecimento = this.db.prepare(`
      SELECT COUNT(*) as total FROM equipamentos e 
      LEFT JOIN estabelecimentos est ON e.estabelecimento_id = est.id 
      WHERE e.estabelecimento_id IS NOT NULL AND est.id IS NULL
    `).get().total;
    
    // Verificar suítes com categorias inexistentes
    const suitesSemCategoria = this.db.prepare(`
      SELECT COUNT(*) as total FROM suites s 
      LEFT JOIN categoria_suite cs ON s.categoria_id = cs.id 
      WHERE s.categoria_id IS NOT NULL AND cs.id IS NULL
    `).get().total;
    
    // Verificar estabelecimentos com clientes inexistentes
    const estabelecimentosSemCliente = this.db.prepare(`
      SELECT COUNT(*) as total FROM estabelecimentos est 
      LEFT JOIN clientes c ON est.cliente_id = c.id 
      WHERE est.cliente_id IS NOT NULL AND c.id IS NULL
    `).get().total;
    
    console.log(`  Equipamentos sem estabelecimento válido: ${equipamentosSemEstabelecimento}`);
    console.log(`  Suítes sem categoria válida: ${suitesSemCategoria}`);  // NOVO
    console.log(`  Estabelecimentos sem cliente válido: ${estabelecimentosSemCliente}`);
    
    if (equipamentosSemEstabelecimento === 0 && suitesSemCategoria === 0 && estabelecimentosSemCliente === 0) {
      console.log('  ✅ Integridade dos dados OK - Reabilitando Foreign Keys');
      this.db.pragma('foreign_keys = ON');
    } else {
      console.log('  ⚠️ Problemas de integridade encontrados - Foreign Keys permanecem desabilitadas');
      console.log('  💡 Recomendação: Limpar dados incônsistentes antes de usar em produção');
    }
  }
}

// Uso do migrador
async function main() {
  const dataDir = 'C:\\dev\\matrix-poc\\public\\data';
  const dbPath = 'C:\\dev\\matrix-poc\\public\\matrix.db';
  
  const migrator = new MatrixMigrator(dataDir, dbPath);
  await migrator.migrate();
}

// Executar se for o arquivo principal
if (require.main === module) {
  main().catch(console.error);
}

module.exports = MatrixMigrator;

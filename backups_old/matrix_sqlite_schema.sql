-- Schema SQLite para Sistema Matrix
-- Baseado na estrutura: Cliente → Estabelecimento → Suite → Equipamento

-- 1. Clientes (Empresas/Redes)
CREATE TABLE clientes (
    id INTEGER PRIMARY KEY,
    cadastro_padrao BOOLEAN DEFAULT FALSE,
    descricao TEXT NOT NULL,          -- Nome comercial
    identificacao TEXT UNIQUE,        -- Código único
    nome TEXT NOT NULL,               -- Nome da empresa
    telefone TEXT,
    endereco TEXT,
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    ultima_alteracao DATETIME DEFAULT CURRENT_TIMESTAMP,
    criado_por TEXT,
    alterado_por TEXT
);

-- 2. Estabelecimentos (Unidades Físicas)
CREATE TABLE estabelecimentos (
    id INTEGER PRIMARY KEY,
    service_token TEXT UNIQUE,
    cliente_id INTEGER NOT NULL,
    full_name TEXT NOT NULL,
    token_discord TEXT,
    nome TEXT NOT NULL,
    telefone TEXT,
    endereco TEXT,
    ativo BOOLEAN DEFAULT TRUE,
    
    -- Configurações de Rede
    mascara_de_rede TEXT,
    gateway TEXT,
    dns_primario TEXT,
    dns_secundario TEXT,
    mac_address TEXT,
    
    -- Configurações de Sistemas
    prefixo_bluetooth TEXT,
    ip_plexter2 TEXT,
    porta_http_plexter2 TEXT,
    ip_plexter3 TEXT,
    porta_http_plexter3 TEXT,
    ip_energy TEXT,
    porta_http_energy TEXT,
    porta_https_energy TEXT,
    ip_automo TEXT,
    porta_http_automo TEXT,
    
    -- QR Codes e Links
    qr_code_wifi TEXT,
    qr_code_cardapio TEXT,
    qr_code_pwa TEXT,
    
    -- Configurações avançadas
    rip TEXT,
    rp TEXT,
    setor BOOLEAN DEFAULT FALSE,
    monitoramento BOOLEAN DEFAULT FALSE,
    
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    ultima_alteracao DATETIME DEFAULT CURRENT_TIMESTAMP,
    criado_por TEXT,
    alterado_por TEXT,
    
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

-- 3. Tipos de Equipamento
CREATE TABLE tipos_equipamento (
    id INTEGER PRIMARY KEY,
    central BOOLEAN DEFAULT FALSE,
    cadastro_padrao BOOLEAN DEFAULT FALSE,
    descricao TEXT NOT NULL,
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    ultima_alteracao DATETIME DEFAULT CURRENT_TIMESTAMP,
    criado_por TEXT,
    alterado_por TEXT
);

-- 4. Famílias de Firmware
CREATE TABLE familias_firmware (
    id INTEGER PRIMARY KEY,
    descricao TEXT NOT NULL,
    tipo_equipamento_id INTEGER,
    FOREIGN KEY (tipo_equipamento_id) REFERENCES tipos_equipamento(id)
);

-- 5. Firmware
CREATE TABLE firmwares (
    id INTEGER PRIMARY KEY,
    descricao TEXT NOT NULL,
    nome_arquivo TEXT,
    data_firmware DATE,
    ativo BOOLEAN DEFAULT TRUE,
    familia_firmware_id INTEGER,
    tipo_firmware INTEGER DEFAULT 1, -- 1 = Produção
    full_name TEXT,
    FOREIGN KEY (familia_firmware_id) REFERENCES familias_firmware(id)
);

-- 6. Modelos de Equipamento
CREATE TABLE modelos (
    id INTEGER PRIMARY KEY,
    descricao TEXT NOT NULL,
    qtde_io INTEGER DEFAULT 0
);

-- 7. Equipamentos
CREATE TABLE equipamentos (
    id INTEGER PRIMARY KEY,
    full_name TEXT,
    cadastro_padrao BOOLEAN DEFAULT FALSE,
    nome TEXT,
    mac_address TEXT UNIQUE NOT NULL,
    
    -- Configurações técnicas
    boot_loader TEXT,
    tcp_ip TEXT,
    rs485 TEXT,
    audio TEXT,
    qtde_entradas TEXT,
    qtde_saidas TEXT,
    qtde_reles TEXT,
    qtde_pwm TEXT,
    sinaleiro TEXT,
    
    -- Relacionamentos
    firmware_id INTEGER,
    modelo_id INTEGER,
    tipo_equipamento_id INTEGER,
    estabelecimento_id INTEGER,
    
    -- IDs de configuração
    ar_id INTEGER,
    tv_te_id INTEGER,
    nome_id INTEGER,
    cenario_id INTEGER,
    principal2_id INTEGER,
    
    -- Configurações funcionais
    tipo_som TEXT,
    tipo_portao TEXT,
    defeito BOOLEAN DEFAULT FALSE,
    livre BOOLEAN DEFAULT TRUE,      -- true = não associado a suíte
    funcao_ar TEXT,
    funcao_tv TEXT,
    
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    ultima_alteracao DATETIME DEFAULT CURRENT_TIMESTAMP,
    criado_por TEXT,
    alterado_por TEXT,
    
    FOREIGN KEY (firmware_id) REFERENCES firmwares(id),
    FOREIGN KEY (modelo_id) REFERENCES modelos(id),
    FOREIGN KEY (tipo_equipamento_id) REFERENCES tipos_equipamento(id),
    FOREIGN KEY (estabelecimento_id) REFERENCES estabelecimentos(id)
);

-- 8. Categoria de Suíte (CORRIGIDO: era tipos_suite)
CREATE TABLE categoria_suite (
    id INTEGER PRIMARY KEY,
    cadastro_padrao BOOLEAN DEFAULT FALSE,
    descricao TEXT NOT NULL,         -- "CHICAGO", "PARIS", "STANDARD"
    estabelecimento_id INTEGER,      -- Categorias podem ser específicas por estabelecimento
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    ultima_alteracao DATETIME DEFAULT CURRENT_TIMESTAMP,
    criado_por TEXT,
    alterado_por TEXT,
    
    FOREIGN KEY (estabelecimento_id) REFERENCES estabelecimentos(id)
);

-- 9. Suítes (CORRIGIDO: tipo_suite_id → categoria_id)
CREATE TABLE suites (
    id INTEGER PRIMARY KEY,
    estabelecimento_id INTEGER NOT NULL,
    categoria_id INTEGER,           -- CORRIGIDO: era tipo_suite_id
    descricao TEXT,                 -- "Apartamento 1", "Suite 101"
    ativo BOOLEAN DEFAULT TRUE,
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    ultima_alteracao DATETIME DEFAULT CURRENT_TIMESTAMP,
    criado_por TEXT,
    alterado_por TEXT,
    
    FOREIGN KEY (estabelecimento_id) REFERENCES estabelecimentos(id),
    FOREIGN KEY (categoria_id) REFERENCES categoria_suite(id)  -- CORRIGIDO
);

-- 10. Associações Equipamento-Suíte
CREATE TABLE equipamento_suite (
    id INTEGER PRIMARY KEY,
    equipamento_id INTEGER NOT NULL,
    suite_id INTEGER NOT NULL,
    data_associacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    associado_por TEXT,
    
    FOREIGN KEY (equipamento_id) REFERENCES equipamentos(id),
    FOREIGN KEY (suite_id) REFERENCES suites(id),
    UNIQUE(equipamento_id)  -- Um equipamento só pode estar em uma suíte
);

-- 11. Perfis de Usuário
CREATE TABLE perfis (
    id INTEGER PRIMARY KEY,
    cadastro_padrao BOOLEAN DEFAULT FALSE,
    descricao TEXT NOT NULL,
    funcionalidades TEXT,  -- JSON com permissões
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    ultima_alteracao DATETIME DEFAULT CURRENT_TIMESTAMP,
    criado_por TEXT,
    alterado_por TEXT
);

-- 12. Chamados (para o dashboard)
CREATE TABLE chamados (
    id INTEGER PRIMARY KEY,
    cliente_id INTEGER NOT NULL,
    estabelecimento_id INTEGER NOT NULL,
    suite_id INTEGER,
    titulo TEXT NOT NULL,
    descricao TEXT,
    status TEXT CHECK(status IN ('aberto', 'em_andamento', 'fechado')) DEFAULT 'aberto',
    prioridade TEXT CHECK(prioridade IN ('baixa', 'media', 'alta', 'critica')) DEFAULT 'media',
    data_abertura DATETIME DEFAULT CURRENT_TIMESTAMP,
    data_fechamento DATETIME,
    aberto_por TEXT,
    atribuido_para TEXT,
    
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    FOREIGN KEY (estabelecimento_id) REFERENCES estabelecimentos(id),
    FOREIGN KEY (suite_id) REFERENCES suites(id)
);

-- ÍNDICES para Performance
CREATE INDEX idx_estabelecimentos_cliente ON estabelecimentos(cliente_id);
CREATE INDEX idx_equipamentos_mac ON equipamentos(mac_address);
CREATE INDEX idx_equipamentos_estabelecimento ON equipamentos(estabelecimento_id);
CREATE INDEX idx_equipamentos_livre ON equipamentos(livre);
CREATE INDEX idx_suites_estabelecimento ON suites(estabelecimento_id);
CREATE INDEX idx_suites_categoria ON suites(categoria_id);  -- NOVO
CREATE INDEX idx_categoria_suite_estabelecimento ON categoria_suite(estabelecimento_id);  -- NOVO
CREATE INDEX idx_equipamento_suite_equipamento ON equipamento_suite(equipamento_id);
CREATE INDEX idx_equipamento_suite_suite ON equipamento_suite(suite_id);
CREATE INDEX idx_chamados_status ON chamados(status);
CREATE INDEX idx_chamados_cliente ON chamados(cliente_id);

-- VIEWS úteis para o Dashboard
CREATE VIEW v_equipamentos_orfaos AS
SELECT e.*, est.nome as estabelecimento_nome, c.descricao as cliente_nome
FROM equipamentos e
JOIN estabelecimentos est ON e.estabelecimento_id = est.id
JOIN clientes c ON est.cliente_id = c.id
WHERE e.livre = TRUE;

CREATE VIEW v_estatisticas_cliente AS
SELECT 
    c.id,
    c.descricao as nome_cliente,
    COUNT(DISTINCT est.id) as total_estabelecimentos,
    COUNT(DISTINCT s.id) as total_suites,
    COUNT(DISTINCT e.id) as total_equipamentos,
    COUNT(DISTINCT CASE WHEN e.livre = TRUE THEN e.id END) as equipamentos_orfaos,
    COUNT(DISTINCT CASE WHEN ch.status = 'aberto' THEN ch.id END) as chamados_abertos
FROM clientes c
LEFT JOIN estabelecimentos est ON c.id = est.cliente_id
LEFT JOIN suites s ON est.id = s.estabelecimento_id
LEFT JOIN equipamentos e ON est.id = e.estabelecimento_id
LEFT JOIN chamados ch ON c.id = ch.cliente_id
GROUP BY c.id, c.descricao;

-- VIEW para suítes com categoria (NOVA)
CREATE VIEW v_suites_com_categoria AS
SELECT 
    s.id,
    s.estabelecimento_id,
    s.descricao as suite_descricao,
    s.ativo,
    cs.id as categoria_id,
    cs.descricao as categoria_descricao,
    cs.cadastro_padrao as categoria_padrao,
    est.nome as estabelecimento_nome,
    c.nome as cliente_nome
FROM suites s
LEFT JOIN categoria_suite cs ON s.categoria_id = cs.id
JOIN estabelecimentos est ON s.estabelecimento_id = est.id
JOIN clientes c ON est.cliente_id = c.id;

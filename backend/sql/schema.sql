-- Schema do banco de dados para o CRM de Leads

CREATE TABLE IF NOT EXISTS app_users (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'user')),
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS leads (
  id SERIAL PRIMARY KEY,
  nome TEXT NOT NULL,
  telefone TEXT NOT NULL,
  estado TEXT,
  cidade TEXT,
  mensagem TEXT,
  pagina_produto TEXT,
  origem TEXT,
  data_consulta TIMESTAMP NOT NULL DEFAULT NOW(),
  estagio TEXT NOT NULL CHECK (estagio IN ('Lead', 'Orçamento', 'Negócio fechado', 'Perdido')),
  valor_orcamento NUMERIC(14,2),
  valor_fechado NUMERIC(14,2),
  motivo_perdido TEXT,
  observacoes TEXT
);

CREATE TABLE IF NOT EXISTS lead_historico (
  id SERIAL PRIMARY KEY,
  lead_id INTEGER NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  estagio TEXT NOT NULL CHECK (estagio IN ('Lead', 'Orçamento', 'Negócio fechado', 'Perdido')),
  data TIMESTAMP NOT NULL DEFAULT NOW(),
  observacao TEXT
);

-- Usuário administrador inicial
-- Em produção, gere o hash com bcrypt (ex: via Node) e substitua aqui.
-- Exemplo para senha "Teste123":
-- const bcrypt = require('bcryptjs');
-- bcrypt.hash('Teste123', 10).then(console.log);
--
-- Depois use o hash gerado no INSERT abaixo:

-- INSERT INTO app_users (email, password_hash, role)
-- VALUES (
--   'ti@mxdobrasil.com.br',
--   '$2a$10$SEU_HASH_AQUI...',
--   'admin'
-- );


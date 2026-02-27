const express = require('express');
const db = require('../db');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.use(authMiddleware);

// GET /api/leads  (lista com filtros simples via query string)
router.get('/', async (req, res) => {
  const { search, stage, origin } = req.query;

  const where = [];
  const params = [];

  if (search) {
    params.push(`%${search.toLowerCase()}%`);
    where.push(
      '(LOWER(nome) LIKE $' +
        params.length +
        ' OR telefone LIKE $' +
        params.length +
        ' OR LOWER(cidade) LIKE $' +
        params.length +
        ' OR LOWER(estado) LIKE $' +
        params.length +
        ' OR LOWER(pagina_produto) LIKE $' +
        params.length +
        ')'
    );
  }

  if (stage) {
    params.push(stage);
    where.push('estagio = $' + params.length);
  }

  if (origin) {
    params.push(origin);
    where.push('origem = $' + params.length);
  }

  const whereSql = where.length ? 'WHERE ' + where.join(' AND ') : '';

  try {
    const result = await db.query(
      `SELECT
         id, nome, telefone, estado, cidade, mensagem,
         pagina_produto AS "paginaProduto",
         origem,
         data_consulta AS "dataConsulta",
         estagio,
         valor_orcamento AS "valorOrcamento",
         valor_fechado AS "valorFechado",
         motivo_perdido AS "motivoPerdido",
         observacoes
       FROM leads
       ${whereSql}
       ORDER BY data_consulta DESC`,
      params
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Erro ao listar leads:', err);
    res.status(500).json({ error: 'Erro ao listar leads' });
  }
});

// GET /api/leads/:id (com histórico)
router.get('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const leadRes = await db.query(
      `SELECT
         id, nome, telefone, estado, cidade, mensagem,
         pagina_produto AS "paginaProduto",
         origem,
         data_consulta AS "dataConsulta",
         estagio,
         valor_orcamento AS "valorOrcamento",
         valor_fechado AS "valorFechado",
         motivo_perdido AS "motivoPerdido",
         observacoes
       FROM leads
       WHERE id = $1`,
      [id]
    );

    if (leadRes.rows.length === 0) {
      return res.status(404).json({ error: 'Lead não encontrado' });
    }

    const histRes = await db.query(
      `SELECT
         id,
         estagio,
         data,
         observacao
       FROM lead_historico
       WHERE lead_id = $1
       ORDER BY data ASC`,
      [id]
    );

    const lead = leadRes.rows[0];
    lead.historico = histRes.rows;

    res.json(lead);
  } catch (err) {
    console.error('Erro ao buscar lead:', err);
    res.status(500).json({ error: 'Erro ao buscar lead' });
  }
});

// POST /api/leads (criar)
router.post('/', async (req, res) => {
  const {
    nome,
    telefone,
    estado,
    cidade,
    mensagem,
    paginaProduto,
    origem,
    observacoes
  } = req.body;

  if (!nome || !telefone) {
    return res.status(400).json({ error: 'Nome e telefone são obrigatórios' });
  }

  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');

    const leadInsert = await client.query(
      `INSERT INTO leads
       (nome, telefone, estado, cidade, mensagem, pagina_produto, origem, estagio, observacoes)
       VALUES ($1,$2,$3,$4,$5,$6,$7,'Lead',$8)
       RETURNING id, data_consulta AS "dataConsulta"`,
      [nome, telefone, estado, cidade, mensagem, paginaProduto, origem, observacoes]
    );

    const leadId = leadInsert.rows[0].id;

    await client.query(
      `INSERT INTO lead_historico (lead_id, estagio, data, observacao)
       VALUES ($1,'Lead',$2,$3)`,
      [
        leadId,
        leadInsert.rows[0].dataConsulta,
        'Lead criado via sistema'
      ]
    );

    await client.query('COMMIT');
    res.status(201).json({ id: leadId });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Erro ao criar lead:', err);
    res.status(500).json({ error: 'Erro ao criar lead' });
  } finally {
    client.release();
  }
});

// PUT /api/leads/:id (atualizar campos gerais)
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const {
    nome,
    telefone,
    estado,
    cidade,
    mensagem,
    paginaProduto,
    origem,
    observacoes
  } = req.body;

  try {
    await db.query(
      `UPDATE leads
       SET nome = $1,
           telefone = $2,
           estado = $3,
           cidade = $4,
           mensagem = $5,
           pagina_produto = $6,
           origem = $7,
           observacoes = $8
       WHERE id = $9`,
      [nome, telefone, estado, cidade, mensagem, paginaProduto, origem, observacoes, id]
    );

    res.json({ success: true });
  } catch (err) {
    console.error('Erro ao atualizar lead:', err);
    res.status(500).json({ error: 'Erro ao atualizar lead' });
  }
});

// POST /api/leads/:id/status  (mudar estágio + histórico)
router.post('/:id/status', async (req, res) => {
  const { id } = req.params;
  const { novoEstagio, valorOrcamento, valorFechado, motivoPerdido, observacaoExtra } = req.body;

  if (!novoEstagio) {
    return res.status(400).json({ error: 'novoEstagio é obrigatório' });
  }

  const client = await db.pool.connect();
  try {
    await client.query('BEGIN');

    const leadRes = await client.query('SELECT estagio FROM leads WHERE id = $1', [id]);
    if (leadRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Lead não encontrado' });
    }

    const currentStage = leadRes.rows[0].estagio;

    // Regra: não pode voltar de "Negócio fechado" para "Orçamento"
    if (currentStage === 'Negócio fechado' && novoEstagio === 'Orçamento') {
      await client.query('ROLLBACK');
      return res
        .status(400)
        .json({ error: 'Lead fechado não pode voltar para Orçamento' });
    }

    let observacao = `Mudou para ${novoEstagio}`;
    if (novoEstagio === 'Negócio fechado' && valorFechado) {
      observacao = `Negócio fechado - Valor: R$ ${Number(valorFechado).toFixed(2)}`;
    } else if (novoEstagio === 'Orçamento' && valorOrcamento) {
      observacao = `Mudou para Orçamento - Valor: R$ ${Number(valorOrcamento).toFixed(2)}`;
    } else if (novoEstagio === 'Perdido' && motivoPerdido) {
      observacao = `Lead perdido - Motivo: ${motivoPerdido}`;
    }

    if (observacaoExtra) {
      observacao += ` ${observacaoExtra}`;
    }

    await client.query(
      `UPDATE leads
       SET estagio = $1,
           valor_orcamento = COALESCE($2, valor_orcamento),
           valor_fechado = COALESCE($3, valor_fechado),
           motivo_perdido = COALESCE($4, motivo_perdido)
       WHERE id = $5`,
      [novoEstagio, valorOrcamento, valorFechado, motivoPerdido, id]
    );

    await client.query(
      `INSERT INTO lead_historico (lead_id, estagio, observacao)
       VALUES ($1, $2, $3)`,
      [id, novoEstagio, observacao]
    );

    await client.query('COMMIT');
    res.json({ success: true });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Erro ao mudar status do lead:', err);
    res.status(500).json({ error: 'Erro ao mudar status do lead' });
  } finally {
    client.release();
  }
});

// DELETE /api/leads/:id
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM leads WHERE id = $1', [id]);
    res.json({ success: true });
  } catch (err) {
    console.error('Erro ao excluir lead:', err);
    res.status(500).json({ error: 'Erro ao excluir lead' });
  }
});

module.exports = router;


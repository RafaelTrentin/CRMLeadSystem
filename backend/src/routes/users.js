const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../db');
const { authMiddleware, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Todas as rotas daqui exigem admin
router.use(authMiddleware, requireAdmin);

// GET /api/users
router.get('/', async (req, res) => {
  try {
    const result = await db.query(
      'SELECT id, email, role, created_at FROM app_users ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Erro ao listar usuários:', err);
    res.status(500).json({ error: 'Erro ao listar usuários' });
  }
});

// POST /api/users
router.post('/', async (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password || !role) {
    return res.status(400).json({ error: 'Email, senha e perfil são obrigatórios' });
  }

  if (!['admin', 'user'].includes(role)) {
    return res.status(400).json({ error: 'Perfil inválido' });
  }

  try {
    const existing = await db.query('SELECT id FROM app_users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Já existe usuário com este email' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const insert = await db.query(
      'INSERT INTO app_users (email, password_hash, role) VALUES ($1, $2, $3) RETURNING id, email, role, created_at',
      [email, passwordHash, role]
    );

    res.status(201).json(insert.rows[0]);
  } catch (err) {
    console.error('Erro ao criar usuário:', err);
    res.status(500).json({ error: 'Erro ao criar usuário' });
  }
});

module.exports = router;


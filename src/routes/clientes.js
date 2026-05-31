const express = require('express');
const router = express.Router();
const pool = require('../db');

// Listar todos os clientes
router.get('/', async (req, res) => {
    try {
        const resultado = await pool.query('SELECT * FROM clientes ORDER BY id');
        res.json(resultado.rows);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

// Buscar cliente por ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const resultado = await pool.query('SELECT * FROM clientes WHERE id = $1', [id]);

        if (resultado.rows.length === 0) {
            return res.status(404).json({ erro: 'Cliente não encontrado' });
        }

        res.json(resultado.rows[0]);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

// Criar cliente
router.post('/', async (req, res) => {
    try {
        const { nome, email } = req.body;

        if (!nome || !email) {
            return res.status(400).json({ erro: 'Os campos nome e email são obrigatórios' });
        }

        const resultado = await pool.query(
            'INSERT INTO clientes (nome, email) VALUES ($1, $2) RETURNING *',
            [nome, email]
        );

        res.status(201).json(resultado.rows[0]);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

// Atualizar cliente
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, email } = req.body;

        const resultado = await pool.query(
            'UPDATE clientes SET nome = $1, email = $2 WHERE id = $3 RETURNING *',
            [nome, email, id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({ erro: 'Cliente não encontrado' });
        }

        res.json(resultado.rows[0]);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

// Remover cliente
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const resultado = await pool.query('DELETE FROM clientes WHERE id = $1 RETURNING *', [id]);

        if (resultado.rows.length === 0) {
            return res.status(404).json({ erro: 'Cliente não encontrado' });
        }

        res.json({ mensagem: 'Cliente removido com sucesso' });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

module.exports = router;

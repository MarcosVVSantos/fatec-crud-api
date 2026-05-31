const express = require('express');
const router = express.Router();
const pool = require('../db');

// Listar todos os pedidos com nome do cliente
router.get('/', async (req, res) => {
    try {
        const resultado = await pool.query(`
            SELECT p.*, c.nome AS cliente_nome
            FROM pedidos p
            JOIN clientes c ON c.id = p.cliente_id
            ORDER BY p.id
        `);
        res.json(resultado.rows);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

// Buscar pedido por ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const resultado = await pool.query(
            `SELECT p.*, c.nome AS cliente_nome
             FROM pedidos p
             JOIN clientes c ON c.id = p.cliente_id
             WHERE p.id = $1`,
            [id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({ erro: 'Pedido não encontrado' });
        }

        res.json(resultado.rows[0]);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

// Criar pedido
router.post('/', async (req, res) => {
    try {
        const { cliente_id, descricao, valor } = req.body;

        if (!cliente_id || !descricao || valor === undefined) {
            return res.status(400).json({ erro: 'Os campos cliente_id, descricao e valor são obrigatórios' });
        }

        const resultado = await pool.query(
            'INSERT INTO pedidos (cliente_id, descricao, valor) VALUES ($1, $2, $3) RETURNING *',
            [cliente_id, descricao, valor]
        );

        res.status(201).json(resultado.rows[0]);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

// Atualizar pedido
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { descricao, valor } = req.body;

        const resultado = await pool.query(
            'UPDATE pedidos SET descricao = $1, valor = $2 WHERE id = $3 RETURNING *',
            [descricao, valor, id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({ erro: 'Pedido não encontrado' });
        }

        res.json(resultado.rows[0]);
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

// Remover pedido
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const resultado = await pool.query('DELETE FROM pedidos WHERE id = $1 RETURNING *', [id]);

        if (resultado.rows.length === 0) {
            return res.status(404).json({ erro: 'Pedido não encontrado' });
        }

        res.json({ mensagem: 'Pedido removido com sucesso' });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});

module.exports = router;

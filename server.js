const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Coloque sua senha do MySQL aqui para testar localmente
    database: 'vini_lanches_db'
});

db.connect((err) => {
    if (err) {
        console.error('Erro ao conectar no MySQL:', err.message);
        return;
    }
    console.log('Conectado ao banco MySQL vini_lanches_db!');
});

// Rota GET: Lista os produtos do cardápio direto do MySQL
app.get('/api/produtos', (req, res) => {
    db.query('SELECT * FROM produtos', (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ erro: 'Erro ao buscar cardápio.' });
        }
        res.json(results);
    });
});

// Rota POST: Grava um novo pedido finalizado no MySQL
app.post('/api/pedidos', (req, res) => {
    const { cliente_nome, cliente_whatsapp, endereco, forma_pagamento, itens_resumo, valor_total } = req.body;
    const sql = 'INSERT INTO pedidos (cliente_nome, cliente_whatsapp, endereco, forma_pagamento, itens_resumo, valor_total) VALUES (?, ?, ?, ?, ?, ?)';

    db.query(sql, [cliente_nome, cliente_whatsapp, endereco, forma_pagamento, itens_resumo, valor_total], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ erro: 'Erro ao registrar pedido.' });
        }
        res.status(201).json({ mensagem: 'Pedido registrado no banco com sucesso!', id: result.insertId });
    });
});
// Rota POST: Cadastra um novo cliente com endereço para entrega no MySQL
app.post('/api/clientes', (req, res) => {
    const { nome, email, whatsapp, endereco_entrega, bairro, complemento } = req.body;
    const sql = 'INSERT INTO clientes (nome, email, whatsapp, endereco_entrega, bairro, complemento) VALUES (?, ?, ?, ?, ?, ?)';

    db.query(sql, [nome, email, whatsapp, endereco_entrega, bairro, complemento], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ erro: 'Erro ao cadastrar cliente.' });
        }
        res.status(201).json({ mensagem: 'Cliente cadastrado com sucesso!', id: result.insertId });
    });
});

app.listen(3002, () => {
    console.log('Servidor Vini Lanches rodando em http://localhost:3002');
});

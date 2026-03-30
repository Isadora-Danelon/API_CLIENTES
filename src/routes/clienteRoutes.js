const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const clienteController = require('../controllers/clienteController');


// GET /produtos - Listar todos os produtos
router.get('/', clienteController.listarTodos);

// GET /produtos/categoria/:categoria - Buscar por categoria
router.get('/nome/:nome', clienteController.buscarPorNome);

// GET /produtos/:id - Buscar produto específico por ID
router.get('/:id', clienteController.buscarPorId);

// POST /produtos - Criar novo produto
router.post('/', clienteController.criar);

// PUT /produtos/:id - Atualizar produto completo
router.put('/:id', clienteController.atualizar);

// DELETE /produtos/:id - Deletar produto
router.delete('/:id', clienteController.deletar);


module.exports = router;
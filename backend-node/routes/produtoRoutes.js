import { Router } from 'express'

import { atualizarProduto, buscarPorId, cadastarProduto, deletarProduto, listarProduto } from '../controllers/produtoController.js'

export const produtoRoutes = Router()

produtoRoutes.post('/', cadastarProduto)
produtoRoutes.get('/', listarProduto)
produtoRoutes.get('/:id', buscarPorId)
produtoRoutes.delete('/:id', deletarProduto)
produtoRoutes.put('/:id', atualizarProduto)
import { Router } from 'express'

import { atualizarLivro, buscarPorId, cadastarLivro, deletarLivro, listarLivro } from '../controllers/livroController.js'

export const livroRoutes = Router()

livroRoutes.post('/', cadastarLivro)
livroRoutes.get('/', listarLivro)
livroRoutes.get('/:id', buscarPorId)
livroRoutes.delete('/:id', deletarLivro)
livroRoutes.put('/:id', atualizarLivro)
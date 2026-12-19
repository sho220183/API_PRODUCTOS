import express from 'express';
import { listarProductos, obtenerProducto, crearProducto, actualizarProducto, eliminarProducto, actualizarParcialProducto } 
    from '../controllers/productoController.js';

import { verificarToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

// GET: listar todos los productos
router.get('/', verificarToken, listarProductos);
// GET: listar un solo producto
router.get('/:id', verificarToken, obtenerProducto);

// POST: registrar un nuevo producto
router.post('/', verificarToken, crearProducto);

// PUT: actualizar un producto existente
router.put('/:id', verificarToken, actualizarProducto);

// PATCH: actualizar parcialmente un producto existente
router.patch('/:id', verificarToken, actualizarParcialProducto);

// DELETE: eliminar un producto existente
router.delete('/:id', verificarToken, eliminarProducto);


export default router;
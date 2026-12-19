import express from 'express';

import {registrarUsuario, loginUsuario } from '../controllers/usuarioController.js';

const router = express.Router();

// Registrar usuario
router.post('/registro', registrarUsuario);

// Iniciar sesión
router.post('/login', loginUsuario);

export default router;
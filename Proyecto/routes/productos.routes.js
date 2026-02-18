/**
 * Rutas para el recurso Productos.
 */
import express from 'express';
import controller from '../controllers/productos.controller.js';

const router = express.Router();

// Definición de endpoints CRUD
router.get('/', (req, res) => controller.getAll(req, res));          // Obtener todos
router.get('/:id', (req, res) => controller.getById(req, res));      // Obtener por ID
router.post('/', (req, res) => controller.create(req, res));         // Crear nuevo
router.put('/:id', (req, res) => controller.update(req, res));       // Actualizar por ID
router.delete('/:id', (req, res) => controller.delete(req, res));    // Eliminar por ID

export default router;

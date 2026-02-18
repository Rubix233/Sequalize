/**
 * Controlador Base para Categorías.
 * Define la lógica estándar de respuesta HTTP para operaciones CRUD sobre Categorías.
 */
import { CategoriasService } from '../../services/categorias.service.js';

export class CategoriasBaseController {
    /** GET / - Obtener todas las categorías */
    async getAll(req, res) {
        try {
            const data = await CategoriasService.getAll();
            res.json(data);
        } catch (error) {
            res.status(500).json({ mensaje: "Error al obtener datos", error: error.message });
        }
    }

    /** GET /:id - Obtener una categoría por su ID */
    async getById(req, res) {
        try {
            const data = await CategoriasService.getById(req.params.id);
            if (!data) return res.status(404).json({ mensaje: "No encontrado" });
            res.json(data);
        } catch (error) {
            res.status(500).json({ mensaje: "Error al obtener detalle", error: error.message });
        }
    }

    /** POST / - Crear una nueva categoría */
    async create(req, res) {
        try {
            const data = await CategoriasService.create(req.body);
            res.status(201).json(data);
        } catch (error) {
            res.status(500).json({ mensaje: "Error al crear", error: error.message });
        }
    }

    /** PUT /:id - Actualizar una categoría existente */
    async update(req, res) {
        try {
            const data = await CategoriasService.update(req.params.id, req.body);
            if (!data) return res.status(404).json({ mensaje: "No encontrado" });
            res.json(data);
        } catch (error) {
            res.status(500).json({ mensaje: "Error al actualizar", error: error.message });
        }
    }

    /** DELETE /:id - Eliminar una categoría */
    async delete(req, res) {
        try {
            const data = await CategoriasService.delete(req.params.id);
            if (!data) return res.status(404).json({ mensaje: "No encontrado" });
            res.json({ mensaje: "Eliminado con éxito" });
        } catch (error) {
            res.status(500).json({ mensaje: "Error al eliminar", error: error.message });
        }
    }
}
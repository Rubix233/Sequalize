/**
 * Controlador específico para Categorías.
 * Hereda la funcionalidad básica de CategoriasBaseController y permite personalizaciones.
 */
import { CategoriasBaseController } from './base/categorias.base.controller.js';

class CategoriasController extends CategoriasBaseController {
    // Aquí puedes sobrescribir métodos del BaseController (getAll, create, etc.) para personalizar la lógica
}

export default new CategoriasController();

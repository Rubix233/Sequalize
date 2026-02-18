/**
 * Servicio para la gestión de las Categorías.
 * Contiene la lógica de negocio y comunicación con el modelo Categorias.
 */
import { Categorias } from '../models/index.js';
import Log from '../models/log.js';

export class CategoriasService {
    /** Recupera todas las categorías de la base de datos */
    static async getAll() {
        return await Categorias.findAll();
    }

    /** Busca una categoría específica por su ID */
    static async getById(id) {
        return await Categorias.findByPk(id);
    }

    /** Crea una nueva categoría y registra la acción en el log */
    static async create(data) {
        const item = await Categorias.create(data);
        await Log.create({ log: `Creado Categorias con ID: ${item.id}` });
        return item;
    }

    /** Actualiza una categoría existente y registra la acción en el log */
    static async update(id, data) {
        const item = await Categorias.findByPk(id);
        if (item) {
            await item.update(data);
            await Log.create({ log: `Actualizado Categorias con ID: ${id}` });
        }
        return item;
    }

    /** Elimina una categoría por su ID y registra la acción en el log */
    static async delete(id) {
        const item = await Categorias.findByPk(id);
        if (item) {
            await item.destroy();
            await Log.create({ log: `Eliminado Categorias con ID: ${id}` });
        }
        return item;
    }
}

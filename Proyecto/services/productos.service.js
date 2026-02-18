/**
 * Servicio para la gestión de los Productos.
 */
import { Productos } from '../models/index.js';
import Log from '../models/log.js';

export class ProductosService {
    /** Obtiene el listado completo de productos */
    static async getAll() {
        return await Productos.findAll();
    }

    /** Obtiene el detalle de un producto por su clave primaria */
    static async getById(id) {
        return await Productos.findByPk(id);
    }

    /** Crea un producto y añade una entrada al registro de auditoría */
    static async create(data) {
        const item = await Productos.create(data);
        await Log.create({ log: `Creado Productos con ID: ${item.id}` });
        return item;
    }

    /** Modifica los datos de un producto existente */
    static async update(id, data) {
        const item = await Productos.findByPk(id);
        if (item) {
            await item.update(data);
            await Log.create({ log: `Actualizado Productos con ID: ${id}` });
        }
        return item;
    }

    /** Elimina un producto del sistema */
    static async delete(id) {
        const item = await Productos.findByPk(id);
        if (item) {
            await item.destroy();
            await Log.create({ log: `Eliminado Productos con ID: ${id}` });
        }
        return item;
    }
}

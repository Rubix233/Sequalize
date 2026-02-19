import { Categorias, Log } from '../models/index.js';

export class CategoriasService {
    /** Obtiene todos los registros del modelo */
    static async getAll() {
        return await Categorias.findAll();
    }

    /** Obtiene un registro por su clave primaria */
    static async getById(id) {
        return await Categorias.findByPk(id);
    }

    /** Crea un nuevo registro y registra la acción en el log */
    static async create(data) {
        const item = await Categorias.create(data);
        await Log.create({ log: `Creado Categorias con ID: ${item.id}` });
        return item;
    }

    /** Actualiza un registro existente y registra la acción en el log */
    static async update(id, data) {
        const item = await Categorias.findByPk(id);
        if (item) {
            await item.update(data);
            await Log.create({ log: `Actualizado Categorias con ID: ${id}` });
        }
        return item;
    }

    /** Elimina un registro por ID y registra la acción en el log */
    static async delete(id) {
        const item = await Categorias.findByPk(id);
        if (item) {
            await item.destroy();
            await Log.create({ log: `Eliminado Categorias con ID: ${id}` });
        }
        return item;
    }
}

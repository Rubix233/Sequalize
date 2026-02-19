import { Clientes, Log } from '../models/index.js';

export class ClientesService {
    /** Obtiene todos los registros del modelo */
    static async getAll() {
        return await Clientes.findAll();
    }

    /** Obtiene un registro por su clave primaria */
    static async getById(id) {
        return await Clientes.findByPk(id);
    }

    /** Crea un nuevo registro y registra la acción en el log */
    static async create(data) {
        const item = await Clientes.create(data);
        await Log.create({ log: `Creado Clientes con ID: ${item.id}` });
        return item;
    }

    /** Actualiza un registro existente y registra la acción en el log */
    static async update(id, data) {
        const item = await Clientes.findByPk(id);
        if (item) {
            await item.update(data);
            await Log.create({ log: `Actualizado Clientes con ID: ${id}` });
        }
        return item;
    }

    /** Elimina un registro por ID y registra la acción en el log */
    static async delete(id) {
        const item = await Clientes.findByPk(id);
        if (item) {
            await item.destroy();
            await Log.create({ log: `Eliminado Clientes con ID: ${id}` });
        }
        return item;
    }
}

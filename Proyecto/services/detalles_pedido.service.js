import { DetallesPedido, Log } from '../models/index.js';

export class DetallesPedidoService {
    /** Obtiene todos los registros del modelo */
    static async getAll() {
        return await DetallesPedido.findAll();
    }

    /** Obtiene un registro por su clave primaria */
    static async getById(id) {
        return await DetallesPedido.findByPk(id);
    }

    /** Crea un nuevo registro y registra la acción en el log */
    static async create(data) {
        const item = await DetallesPedido.create(data);
        await Log.create({ log: `Creado DetallesPedido con ID: ${item.id}` });
        return item;
    }

    /** Actualiza un registro existente y registra la acción en el log */
    static async update(id, data) {
        const item = await DetallesPedido.findByPk(id);
        if (item) {
            await item.update(data);
            await Log.create({ log: `Actualizado DetallesPedido con ID: ${id}` });
        }
        return item;
    }

    /** Elimina un registro por ID y registra la acción en el log */
    static async delete(id) {
        const item = await DetallesPedido.findByPk(id);
        if (item) {
            await item.destroy();
            await Log.create({ log: `Eliminado DetallesPedido con ID: ${id}` });
        }
        return item;
    }
}

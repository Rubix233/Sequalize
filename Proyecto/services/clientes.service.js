/**
 * Servicio para la gestión de Clientes.
 */
import { Clientes } from '../models/index.js';
import Log from '../models/log.js';

export class ClientesService {
    /** Obtiene todos los clientes registrados */
    static async getAll() {
        return await Clientes.findAll();
    }

    /** Busca un cliente por su identificador único */
    static async getById(id) {
        return await Clientes.findByPk(id);
    }

    /** Registra un nuevo cliente y genera un log de la operación */
    static async create(data) {
        const item = await Clientes.create(data);
        await Log.create({ log: `Creado Clientes con ID: ${item.id}` });
        return item;
    }

    /** Actualiza la información de un cliente existente */
    static async update(id, data) {
        const item = await Clientes.findByPk(id);
        if (item) {
            await item.update(data);
            await Log.create({ log: `Actualizado Clientes con ID: ${id}` });
        }
        return item;
    }

    /** Elimina un cliente del sistema */
    static async delete(id) {
        const item = await Clientes.findByPk(id);
        if (item) {
            await item.destroy();
            await Log.create({ log: `Eliminado Clientes con ID: ${id}` });
        }
        return item;
    }
}

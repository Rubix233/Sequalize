/**
 * Servicio para la gestión de Pedidos.
 */
import { Pedidos } from '../models/index.js';
import Log from '../models/log.js';

export class PedidosService {
    /** Lista todos los pedidos realizados */
    static async getAll() {
        return await Pedidos.findAll();
    }

    /** Obtiene la información de un pedido concreto */
    static async getById(id) {
        return await Pedidos.findByPk(id);
    }

    /** Crea un nuevo pedido y registra la acción */
    static async create(data) {
        const item = await Pedidos.create(data);
        await Log.create({ log: `Creado Pedidos con ID: ${item.id}` });
        return item;
    }

    /** Actualiza el estado o datos de un pedido */
    static async update(id, data) {
        const item = await Pedidos.findByPk(id);
        if (item) {
            await item.update(data);
            await Log.create({ log: `Actualizado Pedidos con ID: ${id}` });
        }
        return item;
    }

    /** Cancela o elimina un pedido del sistema */
    static async delete(id) {
        const item = await Pedidos.findByPk(id);
        if (item) {
            await item.destroy();
            await Log.create({ log: `Eliminado Pedidos con ID: ${id}` });
        }
        return item;
    }
}

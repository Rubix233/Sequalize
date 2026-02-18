/**
 * Servicio para la gestión de los Detalles de Pedido.
 */
import { DetallesPedido } from '../models/index.js';
import Log from '../models/log.js';

export class DetallesPedidoService {
    /** Obtiene todas las líneas de detalle de todos los pedidos */
    static async getAll() {
        return await DetallesPedido.findAll();
    }

    /** Obtiene una línea de detalle específica */
    static async getById(id) {
        return await DetallesPedido.findByPk(id);
    }

    /** Registra un nuevo detalle de producto en un pedido */
    static async create(data) {
        const item = await DetallesPedido.create(data);
        await Log.create({ log: `Creado DetallesPedido con ID: ${item.id}` });
        return item;
    }

    /** Actualiza la información de una línea de detalle */
    static async update(id, data) {
        const item = await DetallesPedido.findByPk(id);
        if (item) {
            await item.update(data);
            await Log.create({ log: `Actualizado DetallesPedido con ID: ${id}` });
        }
        return item;
    }

    /** Elimina una línea de detalle de un pedido */
    static async delete(id) {
        const item = await DetallesPedido.findByPk(id);
        if (item) {
            await item.destroy();
            await Log.create({ log: `Eliminado DetallesPedido con ID: ${id}` });
        }
        return item;
    }
}

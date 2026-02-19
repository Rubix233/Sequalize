import { Andyjan, Log } from '../models/index.js';

export class AndyjanService {
    static async getAll() {
        return await Andyjan.findAll();
    }
    static async getById(id) {
        return await Andyjan.findByPk(id);
    }

    static async create(data) {
        if (!Andyjan) throw new Error("Modelo Andyjan no está definido");
        if (!Log) throw new Error("Modelo Log no está definido");

        const item = await Andyjan.create(data);
        await Log.create({ log: `Creado Andyjan con ID: ${item.id}` });
        return item;
    }

    static async update(id, data) {
        const item = await Andyjan.findByPk(id);
        if (item) {
            await item.update(data);
            await Log.create({ log: `Actualizado Andyjan con ID: ${id}` });
        }
        return item;
    }

    static async delete(id) {
        const item = await Andyjan.findByPk(id);
        if (item) {
            await item.destroy();
            await Log.create({ log: `Eliminado Andyjan con ID: ${id}` });
        }
        return item;
    }
}
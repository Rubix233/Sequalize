import { sequelize } from "../config/db.js";
import initModels from "./init-models.js";

const models = initModels(sequelize);

export const {
    categorias: Categorias,
    clientes: Clientes,
    detalles_pedido: DetallesPedido,
    pedidos: Pedidos,
    productos: Productos,
    andyjan: Andyjan,
    log: Log
} = models;

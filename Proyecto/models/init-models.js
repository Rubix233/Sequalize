import { DataTypes } from 'sequelize';
import _andyjan from "./andyjan.js";
import _categorias from "./categorias.js";
import _clientes from "./clientes.js";
import _detalles_pedido from "./detalles_pedido.js";
import _log from "./log.js";
import _pedidos from "./pedidos.js";
import _productos from "./productos.js";

export default function initModels(sequelize) {
  var andyjan = _andyjan(sequelize, DataTypes);
  var categorias = _categorias.init(sequelize, DataTypes);
  var clientes = _clientes.init(sequelize, DataTypes);
  var detalles_pedido = _detalles_pedido.init(sequelize, DataTypes);
  var log = _log;
  var pedidos = _pedidos.init(sequelize, DataTypes);
  var productos = _productos.init(sequelize, DataTypes);

  return {
    andyjan,
    categorias,
    clientes,
    detalles_pedido,
    log,
    pedidos,
    productos,
  };
}

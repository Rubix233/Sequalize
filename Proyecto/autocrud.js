/**
 * Módulo de generación automática de CRUD (AutoCRUD).
 * Este script escanea los modelos de Sequelize y genera automáticamente:
 * 1. Servicios para la lógica de negocio.
 * 2. Controladores Base con métodos CRUD estándar.
 * 3. Controladores Extendidos para personalización opcional.
 * 4. Rutas asociadas a cada modelo.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Configuración de rutas de archivos para módulos ES
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Directorios de salida para las diferentes capas de la arquitectura
const MODELS_DIR = path.join(__dirname, 'models');
const SERVICES_DIR = path.join(__dirname, 'services');
const CONTROLLERS_DIR = path.join(__dirname, 'controllers');
const BASE_CONTROLLERS_DIR = path.join(CONTROLLERS_DIR, 'base');
const ROUTES_DIR = path.join(__dirname, 'routes');

// Asegura que todos los directorios necesarios existan antes de empezar
[SERVICES_DIR, CONTROLLERS_DIR, BASE_CONTROLLERS_DIR, ROUTES_DIR].forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

/**
 * Función principal que genera los archivos CRUD para cada modelo encontrado.
 */
async function generateAutoCRUD() {
    const files = fs.readdirSync(MODELS_DIR);

    // Filtra los archivos de modelos válidos para generar CRUD
    const models = files
        .filter(f => f.endsWith('.js') && f !== 'index.js' && f !== 'init-models.js' && f !== 'log.js')
        .map(f => ({
            name: f.replace('.js', ''),
            // Convierte el nombre del archivo a PascalCase para el nombre de la clase (ej: "detalles_pedido" -> "DetallesPedido")
            className: f.replace('.js', '').charAt(0).toUpperCase() + f.replace('.js', '').slice(1).replace(/_([a-z])/g, (g) => g[1].toUpperCase())
        }));

    for (const model of models) {
        console.log(`Generando CRUD para: ${model.className}...`);

        const serviceName = `${model.name}Service`;
        const controllerBaseName = `${model.name}BaseController`;
        const controllerName = `${model.name}Controller`;
        const routesName = `${model.name}.routes`;

        // --- 1. GENERACIÓN DEL SERVICIO ---
        // Contiene la lógica de interacción directa con la base de datos a través de Sequelize.
        const serviceTemplate = `import { ${model.className} } from '../models/index.js';
import Log from '../models/log.js';

export class ${model.className}Service {
    /** Obtiene todos los registros del modelo */
    static async getAll() {
        return await ${model.className}.findAll();
    }

    /** Obtiene un registro por su clave primaria */
    static async getById(id) {
        return await ${model.className}.findByPk(id);
    }

    /** Crea un nuevo registro y registra la acción en el log */
    static async create(data) {
        const item = await ${model.className}.create(data);
        await Log.create({ log: \`Creado ${model.className} con ID: \${item.id}\` });
        return item;
    }

    /** Actualiza un registro existente y registra la acción en el log */
    static async update(id, data) {
        const item = await ${model.className}.findByPk(id);
        if (item) {
            await item.update(data);
            await Log.create({ log: \`Actualizado ${model.className} con ID: \${id}\` });
        }
        return item;
    }

    /** Elimina un registro por ID y registra la acción en el log */
    static async delete(id) {
        const item = await ${model.className}.findByPk(id);
        if (item) {
            await item.destroy();
            await Log.create({ log: \`Eliminado ${model.className} con ID: \${id}\` });
        }
        return item;
    }
}
`;
        fs.writeFileSync(path.join(SERVICES_DIR, `${model.name}.service.js`), serviceTemplate);

        // --- 2. GENERACIÓN DEL CONTROLADOR BASE ---
        // Implementa el patrón Template Method con métodos estándar para peticiones HTTP.
        const baseControllerTemplate = `import { ${model.className}Service } from '../../services/${model.name}.service.js';

export class ${model.className}BaseController {
    /** Endpoint: GET / - Obtener todos */
    async getAll(req, res) {
        try {
            const data = await ${model.className}Service.getAll();
            res.json(data);
        } catch (error) {
            res.status(500).json({ mensaje: "Error al obtener datos", error: error.message });
        }
    }

    /** Endpoint: GET /:id - Obtener uno por ID */
    async getById(req, res) {
        try {
            const data = await ${model.className}Service.getById(req.params.id);
            if (!data) return res.status(404).json({ mensaje: "No encontrado" });
            res.json(data);
        } catch (error) {
            res.status(500).json({ mensaje: "Error al obtener detalle", error: error.message });
        }
    }

    /** Endpoint: POST / - Crear nuevo registro */
    async create(req, res) {
        try {
            const data = await ${model.className}Service.create(req.body);
            res.status(201).json(data);
        } catch (error) {
            res.status(500).json({ mensaje: "Error al crear", error: error.message });
        }
    }

    /** Endpoint: PUT /:id - Actualizar registro existente */
    async update(req, res) {
        try {
            const data = await ${model.className}Service.update(req.params.id, req.body);
            if (!data) return res.status(404).json({ mensaje: "No encontrado" });
            res.json(data);
        } catch (error) {
            res.status(500).json({ mensaje: "Error al actualizar", error: error.message });
        }
    }

    /** Endpoint: DELETE /:id - Eliminar registro */
    async delete(req, res) {
        try {
            const data = await ${model.className}Service.delete(req.params.id);
            if (!data) return res.status(404).json({ mensaje: "No encontrado" });
            res.json({ mensaje: "Eliminado con éxito" });
        } catch (error) {
            res.status(500).json({ mensaje: "Error al eliminar", error: error.message });
        }
    }
}`;
        fs.writeFileSync(path.join(BASE_CONTROLLERS_DIR, `${model.name}.base.controller.js`), baseControllerTemplate);

        // --- 3. GENERACIÓN DEL CONTROLADOR EXTENDIDO ---
        // Este archivo solo se sobreescribe si no tiene lógica personalizada adicional.
        const controllerPath = path.join(CONTROLLERS_DIR, `${model.name}.controller.js`);
        let shouldOverwrite = true;

        if (fs.existsSync(controllerPath)) {
            const content = fs.readFileSync(controllerPath, 'utf8');
            // Si el controlador ya extiende de la clase Base, asumimos que puede tener lógica personalizada
            if (content.includes(`extends ${model.className}BaseController`)) {
                shouldOverwrite = false;
            }
        }

        if (shouldOverwrite) {
            const controllerTemplate = `import { ${model.className}BaseController } from './base/${model.name}.base.controller.js';

/**
 * Controlador específico para ${model.className}.
 * Extiende del BaseController permitiendo sobrescribir métodos para personalizar la lógica.
 */
class ${model.className}Controller extends ${model.className}BaseController {
    // Aquí puedes sobrescribir métodos del BaseController (ej. getAll, create) para lógica personalizada
}

export default new ${model.className}Controller();
`;
            fs.writeFileSync(controllerPath, controllerTemplate);
        }

        // --- 4. GENERACIÓN DE RUTAS ---
        // Mapea los métodos del controlador a los endpoints correspondientes de Express.
        const routesTemplate = `import express from 'express';
import controller from '../controllers/${model.name}.controller.js';

const router = express.Router();

router.get('/', (req, res) => controller.getAll(req, res));
router.get('/:id', (req, res) => controller.getById(req, res));
router.post('/', (req, res) => controller.create(req, res));
router.put('/:id', (req, res) => controller.update(req, res));
router.delete('/:id', (req, res) => controller.delete(req, res));

export default router;
`;
        fs.writeFileSync(path.join(ROUTES_DIR, `${model.name}.routes.js`), routesTemplate);
    }

    console.log('✅ Generación de AutoCRUD completada.');
}

// Ejecución del generador
generateAutoCRUD();


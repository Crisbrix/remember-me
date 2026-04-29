"use strict";
/**
 * PUNTO DE ENTRADA - Inyección de Dependencias y Arranque del Servidor
 *
 * Responsabilidades:
 * - Crear instancias de todos los componentes
 * - Inyectar dependencias
 * - Configurar Express
 * - Arrancar el servidor
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const repositorio_en_memoria_adapter_1 = require("./infrastructure/adapters/output/repositorio-en-memoria.adapter");
const crear_tarea_use_case_1 = require("./application/use-cases/crear-tarea.use-case");
const listar_tareas_use_case_1 = require("./application/use-cases/listar-tareas.use-case");
const completar_tarea_use_case_1 = require("./application/use-cases/completar-tarea.use-case");
const obtener_pendientes_use_case_1 = require("./application/use-cases/obtener-pendientes.use-case");
const eliminar_tarea_use_case_1 = require("./application/use-cases/eliminar-tarea.use-case");
const archivar_tarea_use_case_1 = require("./application/use-cases/archivar-tarea.use-case");
const task_controller_1 = require("./infrastructure/adapters/input/task.controller");
const task_routes_1 = require("./infrastructure/adapters/input/task.routes");
/**
 * Bootstrapping de la aplicación
 * Aquí es donde se "cablean" todas las dependencias
 */
function initializeApp() {
    // ========== CAPA DE INFRAESTRUCTURA ==========
    // Instanciar el repositorio
    const taskRepository = new repositorio_en_memoria_adapter_1.RepositorioEnMemoria();
    // ========== CAPA DE APLICACIÓN ==========
    // Instanciar los casos de uso
    const crearTareaUseCase = new crear_tarea_use_case_1.CrearTareaUseCase(taskRepository);
    const listarTareasUseCase = new listar_tareas_use_case_1.ListarTareasUseCase(taskRepository);
    const completarTareaUseCase = new completar_tarea_use_case_1.CompletarTareaUseCase(taskRepository);
    const obtenerPendientesUseCase = new obtener_pendientes_use_case_1.ObtenerPendientesUseCase(taskRepository);
    const eliminarTareaUseCase = new eliminar_tarea_use_case_1.EliminarTareaUseCase(taskRepository);
    const archivarTareaUseCase = new archivar_tarea_use_case_1.ArchivarTareaUseCase(taskRepository);
    // Instanciar el controlador
    const taskController = new task_controller_1.TaskController(crearTareaUseCase, listarTareasUseCase, completarTareaUseCase, obtenerPendientesUseCase, eliminarTareaUseCase, archivarTareaUseCase);
    // ========== CONFIGURACIÓN DE EXPRESS ==========
    const app = (0, express_1.default)();
    // Middleware
    app.use(express_1.default.json());
    // CORS habilitado para el frontend
    app.use((req, res, next) => {
        res.header('Access-Control-Allow-Origin', '*');
        res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE');
        res.header('Access-Control-Allow-Headers', 'Content-Type');
        if (req.method === 'OPTIONS') {
            res.sendStatus(200);
        }
        else {
            next();
        }
    });
    // Rutas
    app.use('/api/tareas', (0, task_routes_1.createTaskRoutes)(taskController));
    // Health check
    app.get('/health', (req, res) => {
        res.json({ status: 'ok', timestamp: new Date() });
    });
    // Ruta raíz
    app.get('/', (req, res) => {
        res.json({
            message: 'API de Gestión de Tareas Académicas',
            version: '1.0.0',
            architecture: 'Hexagonal',
            endpoints: {
                crear: 'POST /api/tareas',
                listar: 'GET /api/tareas',
                pendientes: 'GET /api/tareas/pendientes',
                completar: 'PATCH /api/tareas/:id/completar',
                archivar: 'PATCH /api/tareas/:id/archivar',
                eliminar: 'DELETE /api/tareas/:id',
            },
        });
    });
    return app;
}
// ========== ARRANCAR EL SERVIDOR ==========
const PORT = process.env.PORT || 3000;
const app = initializeApp();
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════╗
║   SERVIDOR DE GESTIÓN DE TAREAS INICIADO   ║
╠════════════════════════════════════════════╣
║   Puerto: ${PORT}
║   Arquitectura: Hexagonal                  ║
║   Endpoint: http://localhost:${PORT}       ║
╚════════════════════════════════════════════╝
  `);
});
//# sourceMappingURL=index.js.map
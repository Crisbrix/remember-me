"use strict";
/**
 * CAPA DE INFRAESTRUCTURA - Configuración de Rutas
 *
 * Define los endpoints HTTP y mapea a los controladores
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTaskRoutes = createTaskRoutes;
const express_1 = require("express");
/**
 * Crear el router de tareas
 * @param taskController - Controlador de tareas (inyectado)
 * @returns Router configurado con todas las rutas
 */
function createTaskRoutes(taskController) {
    const router = (0, express_1.Router)();
    /**
     * POST /tareas
     * Crear una nueva tarea
     * Body: { titulo: string }
     */
    router.post('/', (req, res) => taskController.crear(req, res));
    /**
     * GET /tareas
     * Listar todas las tareas
     */
    router.get('/', (req, res) => taskController.listar(req, res));
    /**
     * GET /tareas/pendientes
     * Obtener solo las tareas pendientes
     * NOTA: Esta ruta debe ir ANTES de /:id para evitar conflictos
     */
    router.get('/pendientes', (req, res) => taskController.obtenerPendientes(req, res));
    /**
     * PATCH /tareas/:id/completar
     * Marcar una tarea como completada
     * Params: { id: string }
     */
    router.patch('/:id/completar', (req, res) => taskController.completar(req, res));
    /**
     * PATCH /tareas/:id/archivar
     * Archivar una tarea
     * Params: { id: string }
     */
    router.patch('/:id/archivar', (req, res) => taskController.archivar(req, res));
    /**
     * DELETE /tareas/:id
     * Eliminar una tarea
     * Params: { id: string }
     */
    router.delete('/:id', (req, res) => taskController.eliminar(req, res));
    return router;
}
//# sourceMappingURL=task.routes.js.map
"use strict";
/**
 * CAPA DE INFRAESTRUCTURA - Adaptador de Entrada: API REST
 *
 * Expone los casos de uso como endpoints HTTP
 * Usa Express.js para manejar las rutas
 *
 * Separa completamente la lógica HTTP de la lógica de negocio
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskController = void 0;
const errors_1 = require("../../../domain/errors");
/**
 * Controlador: TaskController
 * Maneja las solicitudes HTTP y delega a los casos de uso
 *
 * Responsabilidades:
 * - Parsear las solicitudes HTTP
 * - Validar entrada HTTP
 * - Llamar a los casos de uso
 * - Formatear la respuesta HTTP
 * - Manejar errores
 */
class TaskController {
    /**
     * Constructor con inyección de dependencias
     * Recibe todos los casos de uso como parámetros
     */
    constructor(crearTareaUseCase, listarTareasUseCase, completarTareaUseCase, obtenerPendientesUseCase, eliminarTareaUseCase, archivarTareaUseCase) {
        this.crearTareaUseCase = crearTareaUseCase;
        this.listarTareasUseCase = listarTareasUseCase;
        this.completarTareaUseCase = completarTareaUseCase;
        this.obtenerPendientesUseCase = obtenerPendientesUseCase;
        this.eliminarTareaUseCase = eliminarTareaUseCase;
        this.archivarTareaUseCase = archivarTareaUseCase;
    }
    /**
     * POST /tareas
     * Crear una nueva tarea
     */
    async crear(req, res) {
        try {
            const { titulo } = req.body;
            // Validación HTTP
            if (!titulo) {
                res.status(400).json({
                    error: 'El título es requerido',
                });
                return;
            }
            // Ejecutar el caso de uso
            const task = await this.crearTareaUseCase.ejecutar(titulo);
            // Responder con éxito
            res.status(201).json({
                success: true,
                data: task.toDTO(),
            });
        }
        catch (error) {
            this.handleError(error, res);
        }
    }
    /**
     * GET /tareas
     * Listar todas las tareas
     */
    async listar(req, res) {
        try {
            // Ejecutar el caso de uso
            const tasks = await this.listarTareasUseCase.ejecutar();
            // Responder con éxito
            res.status(200).json({
                success: true,
                data: tasks.map((task) => task.toDTO()),
            });
        }
        catch (error) {
            this.handleError(error, res);
        }
    }
    /**
     * PATCH /tareas/:id/completar
     * Marcar una tarea como completada
     */
    async completar(req, res) {
        try {
            const { id } = req.params;
            // Ejecutar el caso de uso
            const task = await this.completarTareaUseCase.ejecutar(id);
            // Responder con éxito
            res.status(200).json({
                success: true,
                data: task.toDTO(),
            });
        }
        catch (error) {
            this.handleError(error, res);
        }
    }
    /**
     * GET /tareas/pendientes
     * Obtener solo las tareas pendientes
     */
    async obtenerPendientes(req, res) {
        try {
            // Ejecutar el caso de uso
            const tasks = await this.obtenerPendientesUseCase.ejecutar();
            // Responder con éxito
            res.status(200).json({
                success: true,
                data: tasks.map((task) => task.toDTO()),
            });
        }
        catch (error) {
            this.handleError(error, res);
        }
    }
    /**
     * DELETE /tareas/:id
     * Eliminar una tarea
     */
    async eliminar(req, res) {
        try {
            const { id } = req.params;
            // Ejecutar el caso de uso
            await this.eliminarTareaUseCase.ejecutar(id);
            // Responder con éxito
            res.status(204).send();
        }
        catch (error) {
            this.handleError(error, res);
        }
    }
    /**
     * PATCH /tareas/:id/archivar
     * Archivar una tarea (marcar como completada)
     */
    async archivar(req, res) {
        try {
            const { id } = req.params;
            // Ejecutar el caso de uso
            const task = await this.archivarTareaUseCase.ejecutar(id);
            // Responder con éxito
            res.status(200).json({
                success: true,
                data: task.toDTO(),
            });
        }
        catch (error) {
            this.handleError(error, res);
        }
    }
    /**
     * Manejo centralizado de errores
     * Convierte errores de dominio a respuestas HTTP
     */
    handleError(error, res) {
        if (error instanceof errors_1.DomainError) {
            // Error de dominio - 400 Bad Request
            res.status(400).json({
                success: false,
                error: error.message,
            });
        }
        else {
            // Error interno - 500
            console.error('Error interno:', error);
            res.status(500).json({
                success: false,
                error: 'Error interno del servidor',
            });
        }
    }
}
exports.TaskController = TaskController;
//# sourceMappingURL=task.controller.js.map
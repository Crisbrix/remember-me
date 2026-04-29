"use strict";
/**
 * CAPA DE APLICACIÓN - Caso de Uso: EliminarTarea
 *
 * Orquesta la eliminación de una tarea
 * Implementa la interfaz EliminarTareaInputPort
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.EliminarTareaUseCase = void 0;
const errors_1 = require("../../domain/errors");
/**
 * Caso de Uso: EliminarTarea
 * Responsabilidades:
 * - Validar que la tarea existe
 * - Eliminarla del repositorio
 */
class EliminarTareaUseCase {
    /**
     * Constructor con inyección de dependencias
     * @param taskRepository - Repositorio de tareas (inyectado)
     */
    constructor(taskRepository) {
        this.taskRepository = taskRepository;
    }
    /**
     * Ejecutar el caso de uso
     * @param id - ID de la tarea a eliminar
     * @throws TaskNotFoundError si la tarea no existe
     */
    async ejecutar(id) {
        // 1. Validar que la tarea existe
        const task = await this.taskRepository.findById(id);
        if (!task) {
            throw new errors_1.TaskNotFoundError(id);
        }
        // 2. Eliminar la tarea
        await this.taskRepository.delete(id);
    }
}
exports.EliminarTareaUseCase = EliminarTareaUseCase;
//# sourceMappingURL=eliminar-tarea.use-case.js.map
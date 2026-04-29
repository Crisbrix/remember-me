"use strict";
/**
 * CAPA DE APLICACIÓN - Caso de Uso: CompletarTarea
 *
 * Orquesta el cambio de estado de una tarea a completada
 * Implementa la interfaz CompletarTareaInputPort
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompletarTareaUseCase = void 0;
const errors_1 = require("../../domain/errors");
/**
 * Caso de Uso: CompletarTarea
 * Responsabilidades:
 * - Encontrar la tarea por ID
 * - Validar que existe
 * - Marcar como completada (lógica de dominio)
 * - Guardar los cambios
 * - Retornar la tarea actualizada
 */
class CompletarTareaUseCase {
    /**
     * Constructor con inyección de dependencias
     * @param taskRepository - Repositorio de tareas (inyectado)
     */
    constructor(taskRepository) {
        this.taskRepository = taskRepository;
    }
    /**
     * Ejecutar el caso de uso
     * @param id - ID de la tarea a completar
     * @returns La tarea actualizada
     * @throws TaskNotFoundError si la tarea no existe
     */
    async ejecutar(id) {
        // 1. Obtener la tarea del repositorio
        const task = await this.taskRepository.findById(id);
        // 2. Validar que la tarea existe
        if (!task) {
            throw new errors_1.TaskNotFoundError(id);
        }
        // 3. Ejecutar la lógica de negocio del dominio
        // Cambiar el estado a completada
        task.markAsCompleted();
        // 4. Persistir los cambios
        await this.taskRepository.update(task);
        // 5. Retornar la tarea actualizada
        return task;
    }
}
exports.CompletarTareaUseCase = CompletarTareaUseCase;
//# sourceMappingURL=completar-tarea.use-case.js.map
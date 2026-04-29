"use strict";
/**
 * CAPA DE APLICACIÓN - Caso de Uso: ArchivarTarea
 *
 * Orquesta el archivado (completado) de una tarea
 * Implementa la interfaz ArchivarTareaInputPort
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArchivarTareaUseCase = void 0;
const errors_1 = require("../../domain/errors");
/**
 * Caso de Uso: ArchivarTarea
 * Responsabilidades:
 * - Encontrar la tarea por ID
 * - Marcar como completada (archivo)
 * - Guardar los cambios
 * - Retornar la tarea archivada
 */
class ArchivarTareaUseCase {
    /**
     * Constructor con inyección de dependencias
     * @param taskRepository - Repositorio de tareas (inyectado)
     */
    constructor(taskRepository) {
        this.taskRepository = taskRepository;
    }
    /**
     * Ejecutar el caso de uso
     * @param id - ID de la tarea a archivar
     * @returns La tarea archivada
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
        // Marcar como completada (archivada)
        task.markAsCompleted();
        // 4. Persistir los cambios
        await this.taskRepository.update(task);
        // 5. Retornar la tarea archivada
        return task;
    }
}
exports.ArchivarTareaUseCase = ArchivarTareaUseCase;
//# sourceMappingURL=archivar-tarea.use-case.js.map
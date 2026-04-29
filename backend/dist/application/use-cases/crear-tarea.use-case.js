"use strict";
/**
 * CAPA DE APLICACIÓN - Caso de Uso: CrearTarea
 *
 * Orquesta la creación de una nueva tarea
 * Implementa la interfaz CrearTareaInputPort
 * Utiliza el repositorio (Puerto de Salida)
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CrearTareaUseCase = void 0;
const task_entity_1 = require("../../domain/task.entity");
/**
 * Caso de Uso: CrearTarea
 * Responsabilidades:
 * - Crear la entidad Task del dominio
 * - Guardarla en el repositorio
 * - Retornar la tarea creada
 */
class CrearTareaUseCase {
    /**
     * Constructor con inyección de dependencias
     * @param taskRepository - Repositorio de tareas (inyectado)
     */
    constructor(taskRepository) {
        this.taskRepository = taskRepository;
    }
    /**
     * Ejecutar el caso de uso
     * @param titulo - Título de la nueva tarea
     * @returns La tarea creada
     * @throws EmptyTitleError si el título está vacío
     */
    async ejecutar(titulo) {
        // 1. Crear la entidad del dominio
        // La validación del título ocurre en el constructor del Value Object
        const task = task_entity_1.Task.create(titulo);
        // 2. Persistir la tarea
        await this.taskRepository.save(task);
        // 3. Retornar la tarea creada
        return task;
    }
}
exports.CrearTareaUseCase = CrearTareaUseCase;
//# sourceMappingURL=crear-tarea.use-case.js.map
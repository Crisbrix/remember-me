/**
 * CAPA DE APLICACIÓN - Puertos de Salida
 *
 * Interfaces que definen cómo los casos de uso se comunican
 * con la infraestructura (persistencia, etc.)
 *
 * Los adaptadores de salida implementan estas interfaces
 */
import { Task } from '../../domain/task.entity';
/**
 * Puerto de Salida: TaskRepositoryPort
 * Define el contrato para persistir y recuperar tareas
 *
 * Esta es la interfaz que debe implementar cualquier
 * repositorio (en memoria, base de datos, archivo, etc.)
 */
export interface TaskRepositoryPort {
    /**
     * Guardar una nueva tarea
     * @param task - La tarea a guardar
     */
    save(task: Task): Promise<void>;
    /**
     * Obtener una tarea por ID
     * @param id - ID de la tarea
     * @returns La tarea encontrada o null
     */
    findById(id: string): Promise<Task | null>;
    /**
     * Obtener todas las tareas
     * @returns Array de todas las tareas
     */
    findAll(): Promise<Task[]>;
    /**
     * Actualizar una tarea existente
     * @param task - La tarea a actualizar
     */
    update(task: Task): Promise<void>;
    /**
     * Eliminar una tarea por ID
     * @param id - ID de la tarea a eliminar
     */
    delete(id: string): Promise<void>;
    /**
     * Obtener solo las tareas pendientes
     * @returns Array de tareas con estado PENDIENTE
     */
    findPending(): Promise<Task[]>;
    /**
     * Obtener solo las tareas completadas
     * @returns Array de tareas con estado COMPLETADA
     */
    findCompleted(): Promise<Task[]>;
}
//# sourceMappingURL=output.port.d.ts.map
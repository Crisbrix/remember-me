/**
 * CAPA DE INFRAESTRUCTURA - Adaptador de Salida: RepositorioEnMemoria
 *
 * Implementa el puerto TaskRepositoryPort
 * Almacena las tareas en memoria (en un Map)
 *
 * En producción, esto sería reemplazado por:
 * - Base de datos (MongoDB, PostgreSQL, etc.)
 * - Archivo JSON
 * - Cache distribuido (Redis, etc.)
 */
import { Task } from '../../../domain/task.entity';
import { TaskRepositoryPort } from '../../../application/ports/output.port';
/**
 * Adaptador: RepositorioEnMemoria
 * Implementa TaskRepositoryPort usando un Map en memoria
 */
export declare class RepositorioEnMemoria implements TaskRepositoryPort {
    private tasks;
    /**
     * Guardar una nueva tarea
     * @param task - Tarea a guardar
     */
    save(task: Task): Promise<void>;
    /**
     * Obtener una tarea por ID
     * @param id - ID de la tarea
     * @returns Tarea encontrada o null
     */
    findById(id: string): Promise<Task | null>;
    /**
     * Obtener todas las tareas
     * @returns Array de todas las tareas
     */
    findAll(): Promise<Task[]>;
    /**
     * Actualizar una tarea existente
     * @param task - Tarea a actualizar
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
    /**
     * Método auxiliar para debugging
     * Ver todas las tareas almacenadas
     */
    debug(): void;
}
//# sourceMappingURL=repositorio-en-memoria.adapter.d.ts.map
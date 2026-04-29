/**
 * CAPA DE DOMINIO - Entidad Task
 *
 * Representa una tarea académica
 * Contiene la lógica de negocio relacionada con tareas
 * NO depende de frameworks ni de la infraestructura
 */
import { TaskStatus } from './value-objects';
/**
 * Entidad: Task
 *
 * Representa una tarea académica con todas sus propiedades
 * Encapsula la lógica de cambio de estado y validaciones
 */
export declare class Task {
    private readonly id;
    private title;
    private status;
    private readonly createdAt;
    private updatedAt;
    /**
     * Constructor
     * @param title - Título de la tarea
     * @param status - Estado inicial (por defecto PENDIENTE)
     * @param id - ID opcional (se genera automáticamente si no se proporciona)
     * @param createdAt - Fecha de creación opcional
     * @param updatedAt - Fecha de actualización opcional
     */
    private constructor();
    /**
     * Factory: Crear una nueva tarea
     * @param title - Título de la tarea
     * @returns Nueva instancia de Task
     */
    static create(title: string): Task;
    /**
     * Factory: Restaurar una tarea desde persistencia
     * @param id - ID de la tarea
     * @param title - Título de la tarea
     * @param status - Estado de la tarea
     * @param createdAt - Fecha de creación
     * @param updatedAt - Fecha de actualización
     * @returns Instancia de Task
     */
    static restore(id: string, title: string, status: string, createdAt: Date, updatedAt: Date): Task;
    getId(): string;
    getTitle(): string;
    getStatus(): TaskStatus;
    getCreatedAt(): Date;
    getUpdatedAt(): Date;
    /**
     * Marcar la tarea como completada
     * Lógica de negocio: cambiar el estado de PENDIENTE a COMPLETADA
     */
    markAsCompleted(): void;
    /**
     * Marcar la tarea como pendiente
     * Lógica de negocio: cambiar el estado de COMPLETADA a PENDIENTE
     */
    markAsPending(): void;
    /**
     * Cambiar el título de la tarea
     * @param newTitle - Nuevo título
     */
    changeTitle(newTitle: string): void;
    /**
     * Verificar si la tarea está completada
     */
    isCompleted(): boolean;
    /**
     * Verificar si la tarea está pendiente
     */
    isPending(): boolean;
    /**
     * Convertir la tarea a un objeto plano (DTO)
     * Útil para serialización
     */
    toDTO(): {
        id: string;
        title: string;
        status: TaskStatus;
        createdAt: Date;
        updatedAt: Date;
    };
}
//# sourceMappingURL=task.entity.d.ts.map
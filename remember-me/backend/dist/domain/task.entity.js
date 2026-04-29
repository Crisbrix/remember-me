"use strict";
/**
 * CAPA DE DOMINIO - Entidad Task
 *
 * Representa una tarea académica
 * Contiene la lógica de negocio relacionada con tareas
 * NO depende de frameworks ni de la infraestructura
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Task = void 0;
const uuid_1 = require("uuid");
const value_objects_1 = require("./value-objects");
/**
 * Entidad: Task
 *
 * Representa una tarea académica con todas sus propiedades
 * Encapsula la lógica de cambio de estado y validaciones
 */
class Task {
    /**
     * Constructor
     * @param title - Título de la tarea
     * @param status - Estado inicial (por defecto PENDIENTE)
     * @param id - ID opcional (se genera automáticamente si no se proporciona)
     * @param createdAt - Fecha de creación opcional
     * @param updatedAt - Fecha de actualización opcional
     */
    constructor(id, title, status, createdAt, updatedAt) {
        this.id = id;
        this.title = title;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
    /**
     * Factory: Crear una nueva tarea
     * @param title - Título de la tarea
     * @returns Nueva instancia de Task
     */
    static create(title) {
        const taskId = (0, uuid_1.v4)();
        const taskTitle = new value_objects_1.TaskTitle(title);
        const taskStatus = new value_objects_1.TaskStatusVO(value_objects_1.TaskStatus.PENDING);
        const now = new Date();
        return new Task(taskId, taskTitle, taskStatus, now, now);
    }
    /**
     * Factory: Restaurar una tarea desde persistencia
     * @param id - ID de la tarea
     * @param title - Título de la tarea
     * @param status - Estado de la tarea
     * @param createdAt - Fecha de creación
     * @param updatedAt - Fecha de actualización
     * @returns Instancia de Task
     */
    static restore(id, title, status, createdAt, updatedAt) {
        const taskTitle = new value_objects_1.TaskTitle(title);
        const taskStatus = new value_objects_1.TaskStatusVO(status);
        return new Task(id, taskTitle, taskStatus, createdAt, updatedAt);
    }
    // ============= GETTERS =============
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title.getValue();
    }
    getStatus() {
        return this.status.getValue();
    }
    getCreatedAt() {
        return this.createdAt;
    }
    getUpdatedAt() {
        return this.updatedAt;
    }
    // ============= COMPORTAMIENTO DE NEGOCIO =============
    /**
     * Marcar la tarea como completada
     * Lógica de negocio: cambiar el estado de PENDIENTE a COMPLETADA
     */
    markAsCompleted() {
        this.status = new value_objects_1.TaskStatusVO(value_objects_1.TaskStatus.COMPLETED);
        this.updatedAt = new Date();
    }
    /**
     * Marcar la tarea como pendiente
     * Lógica de negocio: cambiar el estado de COMPLETADA a PENDIENTE
     */
    markAsPending() {
        this.status = new value_objects_1.TaskStatusVO(value_objects_1.TaskStatus.PENDING);
        this.updatedAt = new Date();
    }
    /**
     * Cambiar el título de la tarea
     * @param newTitle - Nuevo título
     */
    changeTitle(newTitle) {
        this.title = new value_objects_1.TaskTitle(newTitle);
        this.updatedAt = new Date();
    }
    /**
     * Verificar si la tarea está completada
     */
    isCompleted() {
        return this.status.isCompleted();
    }
    /**
     * Verificar si la tarea está pendiente
     */
    isPending() {
        return this.status.isPending();
    }
    /**
     * Convertir la tarea a un objeto plano (DTO)
     * Útil para serialización
     */
    toDTO() {
        return {
            id: this.id,
            title: this.title.getValue(),
            status: this.status.getValue(),
            createdAt: this.createdAt,
            updatedAt: this.updatedAt,
        };
    }
}
exports.Task = Task;
//# sourceMappingURL=task.entity.js.map
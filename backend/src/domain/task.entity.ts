/**
 * CAPA DE DOMINIO - Entidad Task
 * 
 * Representa una tarea académica
 * Contiene la lógica de negocio relacionada con tareas
 * NO depende de frameworks ni de la infraestructura
 */

import { v4 as uuidv4 } from 'uuid';
import { TaskTitle, TaskStatusVO, TaskStatus } from './value-objects';

/**
 * Entidad: Task
 * 
 * Representa una tarea académica con todas sus propiedades
 * Encapsula la lógica de cambio de estado y validaciones
 */
export class Task {
  // Identificador único de la tarea
  private readonly id: string;

  // Título de la tarea (Value Object)
  private title: TaskTitle;

  // Estado de la tarea (Value Object)
  private status: TaskStatusVO;

  // Fecha de creación
  private readonly createdAt: Date;

  // Fecha de última actualización
  private updatedAt: Date;

  /**
   * Constructor
   * @param title - Título de la tarea
   * @param status - Estado inicial (por defecto PENDIENTE)
   * @param id - ID opcional (se genera automáticamente si no se proporciona)
   * @param createdAt - Fecha de creación opcional
   * @param updatedAt - Fecha de actualización opcional
   */
  private constructor(
    id: string,
    title: TaskTitle,
    status: TaskStatusVO,
    createdAt: Date,
    updatedAt: Date,
  ) {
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
  static create(title: string): Task {
    const taskId = uuidv4();
    const taskTitle = new TaskTitle(title);
    const taskStatus = new TaskStatusVO(TaskStatus.PENDING);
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
  static restore(
    id: string,
    title: string,
    status: string,
    createdAt: Date,
    updatedAt: Date,
  ): Task {
    const taskTitle = new TaskTitle(title);
    const taskStatus = new TaskStatusVO(status);

    return new Task(id, taskTitle, taskStatus, createdAt, updatedAt);
  }

  // ============= GETTERS =============

  getId(): string {
    return this.id;
  }

  getTitle(): string {
    return this.title.getValue();
  }

  getStatus(): TaskStatus {
    return this.status.getValue();
  }

  getCreatedAt(): Date {
    return this.createdAt;
  }

  getUpdatedAt(): Date {
    return this.updatedAt;
  }

  // ============= COMPORTAMIENTO DE NEGOCIO =============

  /**
   * Marcar la tarea como completada
   * Lógica de negocio: cambiar el estado de PENDIENTE a COMPLETADA
   */
  markAsCompleted(): void {
    this.status = new TaskStatusVO(TaskStatus.COMPLETED);
    this.updatedAt = new Date();
  }

  /**
   * Marcar la tarea como pendiente
   * Lógica de negocio: cambiar el estado de COMPLETADA a PENDIENTE
   */
  markAsPending(): void {
    this.status = new TaskStatusVO(TaskStatus.PENDING);
    this.updatedAt = new Date();
  }

  /**
   * Cambiar el título de la tarea
   * @param newTitle - Nuevo título
   */
  changeTitle(newTitle: string): void {
    this.title = new TaskTitle(newTitle);
    this.updatedAt = new Date();
  }

  /**
   * Verificar si la tarea está completada
   */
  isCompleted(): boolean {
    return this.status.isCompleted();
  }

  /**
   * Verificar si la tarea está pendiente
   */
  isPending(): boolean {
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

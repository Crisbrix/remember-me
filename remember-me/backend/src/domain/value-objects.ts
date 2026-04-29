/**
 * CAPA DE DOMINIO - Value Objects
 * 
 * Objetos que representan valores inmutables del dominio.
 * Encapsulan lógica de validación y comportamiento.
 */

import { EmptyTitleError, InvalidStatusError } from './errors';

/**
 * Value Object: TaskTitle
 * Representa el título de una tarea
 * Garantiza que el título no sea vacío
 */
export class TaskTitle {
  private readonly value: string;

  constructor(title: string) {
    // Validar que el título no esté vacío
    if (!title || title.trim().length === 0) {
      throw new EmptyTitleError();
    }
    this.value = title.trim();
  }

  // Obtener el valor del título
  getValue(): string {
    return this.value;
  }

  // Comparar dos títulos
  equals(other: TaskTitle): boolean {
    return this.value === other.value;
  }
}

/**
 * Enum: TaskStatus
 * Estados posibles de una tarea
 */
export enum TaskStatus {
  PENDING = 'PENDIENTE',
  COMPLETED = 'COMPLETADA',
}

/**
 * Value Object: TaskStatusVO
 * Representa el estado de una tarea
 * Garantiza que solo sea PENDIENTE o COMPLETADA
 */
export class TaskStatusVO {
  private readonly value: TaskStatus;

  constructor(status: string) {
    // Validar que el estado sea válido
    if (!Object.values(TaskStatus).includes(status as TaskStatus)) {
      throw new InvalidStatusError(status);
    }
    this.value = status as TaskStatus;
  }

  // Obtener el valor del estado
  getValue(): TaskStatus {
    return this.value;
  }

  // Verificar si está completada
  isCompleted(): boolean {
    return this.value === TaskStatus.COMPLETED;
  }

  // Verificar si está pendiente
  isPending(): boolean {
    return this.value === TaskStatus.PENDING;
  }

  // Comparar dos estados
  equals(other: TaskStatusVO): boolean {
    return this.value === other.value;
  }
}

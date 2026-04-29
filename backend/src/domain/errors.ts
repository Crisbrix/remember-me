/**
 * CAPA DE DOMINIO - Errores de Negocio
 * 
 * Define los errores específicos de las reglas de negocio.
 * No depende de frameworks ni librerías externas.
 */

/**
 * Clase base para errores de dominio
 * Representa una violación de una regla de negocio
 */
export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DomainError';
  }
}

/**
 * Error: Título vacío
 * Una tarea DEBE tener un título no vacío
 */
export class EmptyTitleError extends DomainError {
  constructor() {
    super('El título de la tarea no puede estar vacío');
    this.name = 'EmptyTitleError';
  }
}

/**
 * Error: Estado inválido
 * Un estado debe ser PENDIENTE o COMPLETADA
 */
export class InvalidStatusError extends DomainError {
  constructor(status: string) {
    super(`El estado '${status}' no es válido. Debe ser 'PENDIENTE' o 'COMPLETADA'`);
    this.name = 'InvalidStatusError';
  }
}

/**
 * Error: Tarea no encontrada
 * Se intenta acceder a una tarea que no existe
 */
export class TaskNotFoundError extends DomainError {
  constructor(taskId: string) {
    super(`La tarea con ID '${taskId}' no fue encontrada`);
    this.name = 'TaskNotFoundError';
  }
}

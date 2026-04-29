"use strict";
/**
 * CAPA DE DOMINIO - Errores de Negocio
 *
 * Define los errores específicos de las reglas de negocio.
 * No depende de frameworks ni librerías externas.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskNotFoundError = exports.InvalidStatusError = exports.EmptyTitleError = exports.DomainError = void 0;
/**
 * Clase base para errores de dominio
 * Representa una violación de una regla de negocio
 */
class DomainError extends Error {
    constructor(message) {
        super(message);
        this.name = 'DomainError';
    }
}
exports.DomainError = DomainError;
/**
 * Error: Título vacío
 * Una tarea DEBE tener un título no vacío
 */
class EmptyTitleError extends DomainError {
    constructor() {
        super('El título de la tarea no puede estar vacío');
        this.name = 'EmptyTitleError';
    }
}
exports.EmptyTitleError = EmptyTitleError;
/**
 * Error: Estado inválido
 * Un estado debe ser PENDIENTE o COMPLETADA
 */
class InvalidStatusError extends DomainError {
    constructor(status) {
        super(`El estado '${status}' no es válido. Debe ser 'PENDIENTE' o 'COMPLETADA'`);
        this.name = 'InvalidStatusError';
    }
}
exports.InvalidStatusError = InvalidStatusError;
/**
 * Error: Tarea no encontrada
 * Se intenta acceder a una tarea que no existe
 */
class TaskNotFoundError extends DomainError {
    constructor(taskId) {
        super(`La tarea con ID '${taskId}' no fue encontrada`);
        this.name = 'TaskNotFoundError';
    }
}
exports.TaskNotFoundError = TaskNotFoundError;
//# sourceMappingURL=errors.js.map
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
export declare class DomainError extends Error {
    constructor(message: string);
}
/**
 * Error: Título vacío
 * Una tarea DEBE tener un título no vacío
 */
export declare class EmptyTitleError extends DomainError {
    constructor();
}
/**
 * Error: Estado inválido
 * Un estado debe ser PENDIENTE o COMPLETADA
 */
export declare class InvalidStatusError extends DomainError {
    constructor(status: string);
}
/**
 * Error: Tarea no encontrada
 * Se intenta acceder a una tarea que no existe
 */
export declare class TaskNotFoundError extends DomainError {
    constructor(taskId: string);
}
//# sourceMappingURL=errors.d.ts.map
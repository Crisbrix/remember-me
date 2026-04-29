/**
 * CAPA DE DOMINIO - Value Objects
 *
 * Objetos que representan valores inmutables del dominio.
 * Encapsulan lógica de validación y comportamiento.
 */
/**
 * Value Object: TaskTitle
 * Representa el título de una tarea
 * Garantiza que el título no sea vacío
 */
export declare class TaskTitle {
    private readonly value;
    constructor(title: string);
    getValue(): string;
    equals(other: TaskTitle): boolean;
}
/**
 * Enum: TaskStatus
 * Estados posibles de una tarea
 */
export declare enum TaskStatus {
    PENDING = "PENDIENTE",
    COMPLETED = "COMPLETADA"
}
/**
 * Value Object: TaskStatusVO
 * Representa el estado de una tarea
 * Garantiza que solo sea PENDIENTE o COMPLETADA
 */
export declare class TaskStatusVO {
    private readonly value;
    constructor(status: string);
    getValue(): TaskStatus;
    isCompleted(): boolean;
    isPending(): boolean;
    equals(other: TaskStatusVO): boolean;
}
//# sourceMappingURL=value-objects.d.ts.map
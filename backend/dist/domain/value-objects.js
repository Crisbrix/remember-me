"use strict";
/**
 * CAPA DE DOMINIO - Value Objects
 *
 * Objetos que representan valores inmutables del dominio.
 * Encapsulan lógica de validación y comportamiento.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskStatusVO = exports.TaskStatus = exports.TaskTitle = void 0;
const errors_1 = require("./errors");
/**
 * Value Object: TaskTitle
 * Representa el título de una tarea
 * Garantiza que el título no sea vacío
 */
class TaskTitle {
    constructor(title) {
        // Validar que el título no esté vacío
        if (!title || title.trim().length === 0) {
            throw new errors_1.EmptyTitleError();
        }
        this.value = title.trim();
    }
    // Obtener el valor del título
    getValue() {
        return this.value;
    }
    // Comparar dos títulos
    equals(other) {
        return this.value === other.value;
    }
}
exports.TaskTitle = TaskTitle;
/**
 * Enum: TaskStatus
 * Estados posibles de una tarea
 */
var TaskStatus;
(function (TaskStatus) {
    TaskStatus["PENDING"] = "PENDIENTE";
    TaskStatus["COMPLETED"] = "COMPLETADA";
})(TaskStatus || (exports.TaskStatus = TaskStatus = {}));
/**
 * Value Object: TaskStatusVO
 * Representa el estado de una tarea
 * Garantiza que solo sea PENDIENTE o COMPLETADA
 */
class TaskStatusVO {
    constructor(status) {
        // Validar que el estado sea válido
        if (!Object.values(TaskStatus).includes(status)) {
            throw new errors_1.InvalidStatusError(status);
        }
        this.value = status;
    }
    // Obtener el valor del estado
    getValue() {
        return this.value;
    }
    // Verificar si está completada
    isCompleted() {
        return this.value === TaskStatus.COMPLETED;
    }
    // Verificar si está pendiente
    isPending() {
        return this.value === TaskStatus.PENDING;
    }
    // Comparar dos estados
    equals(other) {
        return this.value === other.value;
    }
}
exports.TaskStatusVO = TaskStatusVO;
//# sourceMappingURL=value-objects.js.map
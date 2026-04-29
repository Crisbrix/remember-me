"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RepositorioEnMemoria = void 0;
const value_objects_1 = require("../../../domain/value-objects");
/**
 * Adaptador: RepositorioEnMemoria
 * Implementa TaskRepositoryPort usando un Map en memoria
 */
class RepositorioEnMemoria {
    constructor() {
        // Almacenamiento en memoria
        this.tasks = new Map();
    }
    /**
     * Guardar una nueva tarea
     * @param task - Tarea a guardar
     */
    async save(task) {
        this.tasks.set(task.getId(), task);
    }
    /**
     * Obtener una tarea por ID
     * @param id - ID de la tarea
     * @returns Tarea encontrada o null
     */
    async findById(id) {
        return this.tasks.get(id) || null;
    }
    /**
     * Obtener todas las tareas
     * @returns Array de todas las tareas
     */
    async findAll() {
        return Array.from(this.tasks.values());
    }
    /**
     * Actualizar una tarea existente
     * @param task - Tarea a actualizar
     */
    async update(task) {
        this.tasks.set(task.getId(), task);
    }
    /**
     * Eliminar una tarea por ID
     * @param id - ID de la tarea a eliminar
     */
    async delete(id) {
        this.tasks.delete(id);
    }
    /**
     * Obtener solo las tareas pendientes
     * @returns Array de tareas con estado PENDIENTE
     */
    async findPending() {
        return Array.from(this.tasks.values()).filter((task) => task.getStatus() === value_objects_1.TaskStatus.PENDING);
    }
    /**
     * Obtener solo las tareas completadas
     * @returns Array de tareas con estado COMPLETADA
     */
    async findCompleted() {
        return Array.from(this.tasks.values()).filter((task) => task.getStatus() === value_objects_1.TaskStatus.COMPLETED);
    }
    /**
     * Método auxiliar para debugging
     * Ver todas las tareas almacenadas
     */
    debug() {
        console.log('=== TAREAS EN MEMORIA ===');
        this.tasks.forEach((task) => {
            console.log(`${task.getId()}: ${task.getTitle()} [${task.getStatus()}]`);
        });
    }
}
exports.RepositorioEnMemoria = RepositorioEnMemoria;
//# sourceMappingURL=repositorio-en-memoria.adapter.js.map
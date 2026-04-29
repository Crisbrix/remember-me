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

import { Task } from '../../../domain/task.entity';
import { TaskRepositoryPort } from '../../../application/ports/output.port';
import { TaskStatus } from '../../../domain/value-objects';

/**
 * Adaptador: RepositorioEnMemoria
 * Implementa TaskRepositoryPort usando un Map en memoria
 */
export class RepositorioEnMemoria implements TaskRepositoryPort {
  // Almacenamiento en memoria
  private tasks: Map<string, Task> = new Map();

  /**
   * Guardar una nueva tarea
   * @param task - Tarea a guardar
   */
  async save(task: Task): Promise<void> {
    this.tasks.set(task.getId(), task);
  }

  /**
   * Obtener una tarea por ID
   * @param id - ID de la tarea
   * @returns Tarea encontrada o null
   */
  async findById(id: string): Promise<Task | null> {
    return this.tasks.get(id) || null;
  }

  /**
   * Obtener todas las tareas
   * @returns Array de todas las tareas
   */
  async findAll(): Promise<Task[]> {
    return Array.from(this.tasks.values());
  }

  /**
   * Actualizar una tarea existente
   * @param task - Tarea a actualizar
   */
  async update(task: Task): Promise<void> {
    this.tasks.set(task.getId(), task);
  }

  /**
   * Eliminar una tarea por ID
   * @param id - ID de la tarea a eliminar
   */
  async delete(id: string): Promise<void> {
    this.tasks.delete(id);
  }

  /**
   * Obtener solo las tareas pendientes
   * @returns Array de tareas con estado PENDIENTE
   */
  async findPending(): Promise<Task[]> {
    return Array.from(this.tasks.values()).filter(
      (task) => task.getStatus() === TaskStatus.PENDING,
    );
  }

  /**
   * Obtener solo las tareas completadas
   * @returns Array de tareas con estado COMPLETADA
   */
  async findCompleted(): Promise<Task[]> {
    return Array.from(this.tasks.values()).filter(
      (task) => task.getStatus() === TaskStatus.COMPLETED,
    );
  }

  /**
   * Método auxiliar para debugging
   * Ver todas las tareas almacenadas
   */
  debug(): void {
    console.log('=== TAREAS EN MEMORIA ===');
    this.tasks.forEach((task) => {
      console.log(`${task.getId()}: ${task.getTitle()} [${task.getStatus()}]`);
    });
  }
}

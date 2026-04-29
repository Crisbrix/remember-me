/**
 * CAPA DE APLICACIÓN - Caso de Uso: CompletarTarea
 * 
 * Orquesta el cambio de estado de una tarea a completada
 * Implementa la interfaz CompletarTareaInputPort
 */

import { Task } from '../../domain/task.entity';
import { CompletarTareaInputPort } from '../ports/input.port';
import { TaskRepositoryPort } from '../ports/output.port';
import { TaskNotFoundError } from '../../domain/errors';

/**
 * Caso de Uso: CompletarTarea
 * Responsabilidades:
 * - Encontrar la tarea por ID
 * - Validar que existe
 * - Marcar como completada (lógica de dominio)
 * - Guardar los cambios
 * - Retornar la tarea actualizada
 */
export class CompletarTareaUseCase implements CompletarTareaInputPort {
  /**
   * Constructor con inyección de dependencias
   * @param taskRepository - Repositorio de tareas (inyectado)
   */
  constructor(private readonly taskRepository: TaskRepositoryPort) {}

  /**
   * Ejecutar el caso de uso
   * @param id - ID de la tarea a completar
   * @returns La tarea actualizada
   * @throws TaskNotFoundError si la tarea no existe
   */
  async ejecutar(id: string): Promise<Task> {
    // 1. Obtener la tarea del repositorio
    const task = await this.taskRepository.findById(id);

    // 2. Validar que la tarea existe
    if (!task) {
      throw new TaskNotFoundError(id);
    }

    // 3. Ejecutar la lógica de negocio del dominio
    // Cambiar el estado a completada
    task.markAsCompleted();

    // 4. Persistir los cambios
    await this.taskRepository.update(task);

    // 5. Retornar la tarea actualizada
    return task;
  }
}

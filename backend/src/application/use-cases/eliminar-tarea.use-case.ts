/**
 * CAPA DE APLICACIÓN - Caso de Uso: EliminarTarea
 * 
 * Orquesta la eliminación de una tarea
 * Implementa la interfaz EliminarTareaInputPort
 */

import { EliminarTareaInputPort } from '../ports/input.port';
import { TaskRepositoryPort } from '../ports/output.port';
import { TaskNotFoundError } from '../../domain/errors';

/**
 * Caso de Uso: EliminarTarea
 * Responsabilidades:
 * - Validar que la tarea existe
 * - Eliminarla del repositorio
 */
export class EliminarTareaUseCase implements EliminarTareaInputPort {
  /**
   * Constructor con inyección de dependencias
   * @param taskRepository - Repositorio de tareas (inyectado)
   */
  constructor(private readonly taskRepository: TaskRepositoryPort) {}

  /**
   * Ejecutar el caso de uso
   * @param id - ID de la tarea a eliminar
   * @throws TaskNotFoundError si la tarea no existe
   */
  async ejecutar(id: string): Promise<void> {
    // 1. Validar que la tarea existe
    const task = await this.taskRepository.findById(id);

    if (!task) {
      throw new TaskNotFoundError(id);
    }

    // 2. Eliminar la tarea
    await this.taskRepository.delete(id);
  }
}

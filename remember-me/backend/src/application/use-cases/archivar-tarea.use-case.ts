/**
 * CAPA DE APLICACIÓN - Caso de Uso: ArchivarTarea
 * 
 * Orquesta el archivado (completado) de una tarea
 * Implementa la interfaz ArchivarTareaInputPort
 */

import { Task } from '../../domain/task.entity';
import { ArchivarTareaInputPort } from '../ports/input.port';
import { TaskRepositoryPort } from '../ports/output.port';
import { TaskNotFoundError } from '../../domain/errors';

/**
 * Caso de Uso: ArchivarTarea
 * Responsabilidades:
 * - Encontrar la tarea por ID
 * - Marcar como completada (archivo)
 * - Guardar los cambios
 * - Retornar la tarea archivada
 */
export class ArchivarTareaUseCase implements ArchivarTareaInputPort {
  /**
   * Constructor con inyección de dependencias
   * @param taskRepository - Repositorio de tareas (inyectado)
   */
  constructor(private readonly taskRepository: TaskRepositoryPort) {}

  /**
   * Ejecutar el caso de uso
   * @param id - ID de la tarea a archivar
   * @returns La tarea archivada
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
    // Marcar como completada (archivada)
    task.markAsCompleted();

    // 4. Persistir los cambios
    await this.taskRepository.update(task);

    // 5. Retornar la tarea archivada
    return task;
  }
}

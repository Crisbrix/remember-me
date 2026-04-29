/**
 * CAPA DE APLICACIÓN - Caso de Uso: ListarTareas
 * 
 * Orquesta la obtención de todas las tareas
 * Implementa la interfaz ListarTareasInputPort
 */

import { Task } from '../../domain/task.entity';
import { ListarTareasInputPort } from '../ports/input.port';
import { TaskRepositoryPort } from '../ports/output.port';

/**
 * Caso de Uso: ListarTareas
 * Responsabilidades:
 * - Recuperar todas las tareas del repositorio
 * - Retornarlas al adaptador de entrada
 */
export class ListarTareasUseCase implements ListarTareasInputPort {
  /**
   * Constructor con inyección de dependencias
   * @param taskRepository - Repositorio de tareas (inyectado)
   */
  constructor(private readonly taskRepository: TaskRepositoryPort) {}

  /**
   * Ejecutar el caso de uso
   * @returns Array de todas las tareas
   */
  async ejecutar(): Promise<Task[]> {
    // Recuperar todas las tareas del repositorio
    return await this.taskRepository.findAll();
  }
}

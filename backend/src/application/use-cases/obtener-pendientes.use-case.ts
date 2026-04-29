/**
 * CAPA DE APLICACIÓN - Caso de Uso: ObtenerPendientes
 * 
 * Orquesta la obtención de solo las tareas pendientes
 * Implementa la interfaz ObtenerPendientesInputPort
 */

import { Task } from '../../domain/task.entity';
import { ObtenerPendientesInputPort } from '../ports/input.port';
import { TaskRepositoryPort } from '../ports/output.port';

/**
 * Caso de Uso: ObtenerPendientes
 * Responsabilidades:
 * - Recuperar solo las tareas pendientes del repositorio
 * - Retornarlas al adaptador de entrada
 */
export class ObtenerPendientesUseCase implements ObtenerPendientesInputPort {
  /**
   * Constructor con inyección de dependencias
   * @param taskRepository - Repositorio de tareas (inyectado)
   */
  constructor(private readonly taskRepository: TaskRepositoryPort) {}

  /**
   * Ejecutar el caso de uso
   * @returns Array de tareas pendientes
   */
  async ejecutar(): Promise<Task[]> {
    // Recuperar solo las tareas con estado PENDIENTE
    return await this.taskRepository.findPending();
  }
}

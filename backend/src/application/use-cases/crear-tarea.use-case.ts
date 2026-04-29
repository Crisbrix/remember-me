/**
 * CAPA DE APLICACIÓN - Caso de Uso: CrearTarea
 * 
 * Orquesta la creación de una nueva tarea
 * Implementa la interfaz CrearTareaInputPort
 * Utiliza el repositorio (Puerto de Salida)
 */

import { Task } from '../../domain/task.entity';
import { CrearTareaInputPort } from '../ports/input.port';
import { TaskRepositoryPort } from '../ports/output.port';

/**
 * Caso de Uso: CrearTarea
 * Responsabilidades:
 * - Crear la entidad Task del dominio
 * - Guardarla en el repositorio
 * - Retornar la tarea creada
 */
export class CrearTareaUseCase implements CrearTareaInputPort {
  /**
   * Constructor con inyección de dependencias
   * @param taskRepository - Repositorio de tareas (inyectado)
   */
  constructor(private readonly taskRepository: TaskRepositoryPort) {}

  /**
   * Ejecutar el caso de uso
   * @param titulo - Título de la nueva tarea
   * @returns La tarea creada
   * @throws EmptyTitleError si el título está vacío
   */
  async ejecutar(titulo: string): Promise<Task> {
    // 1. Crear la entidad del dominio
    // La validación del título ocurre en el constructor del Value Object
    const task = Task.create(titulo);

    // 2. Persistir la tarea
    await this.taskRepository.save(task);

    // 3. Retornar la tarea creada
    return task;
  }
}

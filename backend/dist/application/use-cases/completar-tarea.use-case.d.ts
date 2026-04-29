/**
 * CAPA DE APLICACIÓN - Caso de Uso: CompletarTarea
 *
 * Orquesta el cambio de estado de una tarea a completada
 * Implementa la interfaz CompletarTareaInputPort
 */
import { Task } from '../../domain/task.entity';
import { CompletarTareaInputPort } from '../ports/input.port';
import { TaskRepositoryPort } from '../ports/output.port';
/**
 * Caso de Uso: CompletarTarea
 * Responsabilidades:
 * - Encontrar la tarea por ID
 * - Validar que existe
 * - Marcar como completada (lógica de dominio)
 * - Guardar los cambios
 * - Retornar la tarea actualizada
 */
export declare class CompletarTareaUseCase implements CompletarTareaInputPort {
    private readonly taskRepository;
    /**
     * Constructor con inyección de dependencias
     * @param taskRepository - Repositorio de tareas (inyectado)
     */
    constructor(taskRepository: TaskRepositoryPort);
    /**
     * Ejecutar el caso de uso
     * @param id - ID de la tarea a completar
     * @returns La tarea actualizada
     * @throws TaskNotFoundError si la tarea no existe
     */
    ejecutar(id: string): Promise<Task>;
}
//# sourceMappingURL=completar-tarea.use-case.d.ts.map
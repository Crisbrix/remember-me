/**
 * CAPA DE APLICACIÓN - Caso de Uso: ArchivarTarea
 *
 * Orquesta el archivado (completado) de una tarea
 * Implementa la interfaz ArchivarTareaInputPort
 */
import { Task } from '../../domain/task.entity';
import { ArchivarTareaInputPort } from '../ports/input.port';
import { TaskRepositoryPort } from '../ports/output.port';
/**
 * Caso de Uso: ArchivarTarea
 * Responsabilidades:
 * - Encontrar la tarea por ID
 * - Marcar como completada (archivo)
 * - Guardar los cambios
 * - Retornar la tarea archivada
 */
export declare class ArchivarTareaUseCase implements ArchivarTareaInputPort {
    private readonly taskRepository;
    /**
     * Constructor con inyección de dependencias
     * @param taskRepository - Repositorio de tareas (inyectado)
     */
    constructor(taskRepository: TaskRepositoryPort);
    /**
     * Ejecutar el caso de uso
     * @param id - ID de la tarea a archivar
     * @returns La tarea archivada
     * @throws TaskNotFoundError si la tarea no existe
     */
    ejecutar(id: string): Promise<Task>;
}
//# sourceMappingURL=archivar-tarea.use-case.d.ts.map
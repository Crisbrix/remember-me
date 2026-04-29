/**
 * CAPA DE APLICACIÓN - Caso de Uso: EliminarTarea
 *
 * Orquesta la eliminación de una tarea
 * Implementa la interfaz EliminarTareaInputPort
 */
import { EliminarTareaInputPort } from '../ports/input.port';
import { TaskRepositoryPort } from '../ports/output.port';
/**
 * Caso de Uso: EliminarTarea
 * Responsabilidades:
 * - Validar que la tarea existe
 * - Eliminarla del repositorio
 */
export declare class EliminarTareaUseCase implements EliminarTareaInputPort {
    private readonly taskRepository;
    /**
     * Constructor con inyección de dependencias
     * @param taskRepository - Repositorio de tareas (inyectado)
     */
    constructor(taskRepository: TaskRepositoryPort);
    /**
     * Ejecutar el caso de uso
     * @param id - ID de la tarea a eliminar
     * @throws TaskNotFoundError si la tarea no existe
     */
    ejecutar(id: string): Promise<void>;
}
//# sourceMappingURL=eliminar-tarea.use-case.d.ts.map
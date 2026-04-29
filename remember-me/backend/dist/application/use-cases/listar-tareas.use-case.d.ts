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
export declare class ListarTareasUseCase implements ListarTareasInputPort {
    private readonly taskRepository;
    /**
     * Constructor con inyección de dependencias
     * @param taskRepository - Repositorio de tareas (inyectado)
     */
    constructor(taskRepository: TaskRepositoryPort);
    /**
     * Ejecutar el caso de uso
     * @returns Array de todas las tareas
     */
    ejecutar(): Promise<Task[]>;
}
//# sourceMappingURL=listar-tareas.use-case.d.ts.map
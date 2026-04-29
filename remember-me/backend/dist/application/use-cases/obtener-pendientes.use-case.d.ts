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
export declare class ObtenerPendientesUseCase implements ObtenerPendientesInputPort {
    private readonly taskRepository;
    /**
     * Constructor con inyección de dependencias
     * @param taskRepository - Repositorio de tareas (inyectado)
     */
    constructor(taskRepository: TaskRepositoryPort);
    /**
     * Ejecutar el caso de uso
     * @returns Array de tareas pendientes
     */
    ejecutar(): Promise<Task[]>;
}
//# sourceMappingURL=obtener-pendientes.use-case.d.ts.map
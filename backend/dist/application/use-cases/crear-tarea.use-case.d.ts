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
export declare class CrearTareaUseCase implements CrearTareaInputPort {
    private readonly taskRepository;
    /**
     * Constructor con inyección de dependencias
     * @param taskRepository - Repositorio de tareas (inyectado)
     */
    constructor(taskRepository: TaskRepositoryPort);
    /**
     * Ejecutar el caso de uso
     * @param titulo - Título de la nueva tarea
     * @returns La tarea creada
     * @throws EmptyTitleError si el título está vacío
     */
    ejecutar(titulo: string): Promise<Task>;
}
//# sourceMappingURL=crear-tarea.use-case.d.ts.map
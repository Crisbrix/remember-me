/**
 * CAPA DE APLICACIÓN - Puertos de Entrada
 *
 * Interfaces que definen cómo se comunican los adaptadores de entrada
 * (API REST) con los casos de uso.
 *
 * Representan los puntos de acceso a la lógica de negocio
 */
import { Task } from '../../domain/task.entity';
/**
 * Puerto de Entrada: CrearTareaInputPort
 * Define el contrato para crear una nueva tarea
 */
export interface CrearTareaInputPort {
    /**
     * Crear una nueva tarea
     * @param titulo - Título de la tarea
     * @returns La tarea creada
     */
    ejecutar(titulo: string): Promise<Task>;
}
/**
 * Puerto de Entrada: ListarTareasInputPort
 * Define el contrato para listar todas las tareas
 */
export interface ListarTareasInputPort {
    /**
     * Obtener todas las tareas
     * @returns Array de todas las tareas
     */
    ejecutar(): Promise<Task[]>;
}
/**
 * Puerto de Entrada: CompletarTareaInputPort
 * Define el contrato para marcar una tarea como completada
 */
export interface CompletarTareaInputPort {
    /**
     * Marcar una tarea como completada
     * @param id - ID de la tarea
     * @returns La tarea actualizada
     */
    ejecutar(id: string): Promise<Task>;
}
/**
 * Puerto de Entrada: ObtenerPendientesInputPort
 * Define el contrato para obtener solo las tareas pendientes
 */
export interface ObtenerPendientesInputPort {
    /**
     * Obtener todas las tareas pendientes
     * @returns Array de tareas pendientes
     */
    ejecutar(): Promise<Task[]>;
}
/**
 * Puerto de Entrada: EliminarTareaInputPort
 * Define el contrato para eliminar una tarea
 */
export interface EliminarTareaInputPort {
    /**
     * Eliminar una tarea
     * @param id - ID de la tarea a eliminar
     */
    ejecutar(id: string): Promise<void>;
}
/**
 * Puerto de Entrada: ArchivarTareaInputPort
 * Define el contrato para archivar una tarea
 * (Marcarla como completada sin eliminarla)
 */
export interface ArchivarTareaInputPort {
    /**
     * Archivar una tarea (marcar como completada)
     * @param id - ID de la tarea a archivar
     * @returns La tarea archivada
     */
    ejecutar(id: string): Promise<Task>;
}
//# sourceMappingURL=input.port.d.ts.map
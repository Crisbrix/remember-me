/**
 * CAPA DE INFRAESTRUCTURA - Adaptador de Entrada: API REST
 *
 * Expone los casos de uso como endpoints HTTP
 * Usa Express.js para manejar las rutas
 *
 * Separa completamente la lógica HTTP de la lógica de negocio
 */
import { Request, Response } from 'express';
import { CrearTareaInputPort, ListarTareasInputPort, CompletarTareaInputPort, ObtenerPendientesInputPort, EliminarTareaInputPort, ArchivarTareaInputPort } from '../../../application/ports/input.port';
/**
 * Controlador: TaskController
 * Maneja las solicitudes HTTP y delega a los casos de uso
 *
 * Responsabilidades:
 * - Parsear las solicitudes HTTP
 * - Validar entrada HTTP
 * - Llamar a los casos de uso
 * - Formatear la respuesta HTTP
 * - Manejar errores
 */
export declare class TaskController {
    private readonly crearTareaUseCase;
    private readonly listarTareasUseCase;
    private readonly completarTareaUseCase;
    private readonly obtenerPendientesUseCase;
    private readonly eliminarTareaUseCase;
    private readonly archivarTareaUseCase;
    /**
     * Constructor con inyección de dependencias
     * Recibe todos los casos de uso como parámetros
     */
    constructor(crearTareaUseCase: CrearTareaInputPort, listarTareasUseCase: ListarTareasInputPort, completarTareaUseCase: CompletarTareaInputPort, obtenerPendientesUseCase: ObtenerPendientesInputPort, eliminarTareaUseCase: EliminarTareaInputPort, archivarTareaUseCase: ArchivarTareaInputPort);
    /**
     * POST /tareas
     * Crear una nueva tarea
     */
    crear(req: Request, res: Response): Promise<void>;
    /**
     * GET /tareas
     * Listar todas las tareas
     */
    listar(req: Request, res: Response): Promise<void>;
    /**
     * PATCH /tareas/:id/completar
     * Marcar una tarea como completada
     */
    completar(req: Request, res: Response): Promise<void>;
    /**
     * GET /tareas/pendientes
     * Obtener solo las tareas pendientes
     */
    obtenerPendientes(req: Request, res: Response): Promise<void>;
    /**
     * DELETE /tareas/:id
     * Eliminar una tarea
     */
    eliminar(req: Request, res: Response): Promise<void>;
    /**
     * PATCH /tareas/:id/archivar
     * Archivar una tarea (marcar como completada)
     */
    archivar(req: Request, res: Response): Promise<void>;
    /**
     * Manejo centralizado de errores
     * Convierte errores de dominio a respuestas HTTP
     */
    private handleError;
}
//# sourceMappingURL=task.controller.d.ts.map
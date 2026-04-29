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
import { DomainError } from '../../../domain/errors';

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
export class TaskController {
  /**
   * Constructor con inyección de dependencias
   * Recibe todos los casos de uso como parámetros
   */
  constructor(
    private readonly crearTareaUseCase: CrearTareaInputPort,
    private readonly listarTareasUseCase: ListarTareasInputPort,
    private readonly completarTareaUseCase: CompletarTareaInputPort,
    private readonly obtenerPendientesUseCase: ObtenerPendientesInputPort,
    private readonly eliminarTareaUseCase: EliminarTareaInputPort,
    private readonly archivarTareaUseCase: ArchivarTareaInputPort,
  ) {}

  /**
   * POST /tareas
   * Crear una nueva tarea
   */
  async crear(req: Request, res: Response): Promise<void> {
    try {
      const { titulo } = req.body;

      // Validación HTTP
      if (!titulo) {
        res.status(400).json({
          error: 'El título es requerido',
        });
        return;
      }

      // Ejecutar el caso de uso
      const task = await this.crearTareaUseCase.ejecutar(titulo);

      // Responder con éxito
      res.status(201).json({
        success: true,
        data: task.toDTO(),
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  /**
   * GET /tareas
   * Listar todas las tareas
   */
  async listar(req: Request, res: Response): Promise<void> {
    try {
      // Ejecutar el caso de uso
      const tasks = await this.listarTareasUseCase.ejecutar();

      // Responder con éxito
      res.status(200).json({
        success: true,
        data: tasks.map((task) => task.toDTO()),
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  /**
   * PATCH /tareas/:id/completar
   * Marcar una tarea como completada
   */
  async completar(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      // Ejecutar el caso de uso
      const task = await this.completarTareaUseCase.ejecutar(id);

      // Responder con éxito
      res.status(200).json({
        success: true,
        data: task.toDTO(),
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  /**
   * GET /tareas/pendientes
   * Obtener solo las tareas pendientes
   */
  async obtenerPendientes(req: Request, res: Response): Promise<void> {
    try {
      // Ejecutar el caso de uso
      const tasks = await this.obtenerPendientesUseCase.ejecutar();

      // Responder con éxito
      res.status(200).json({
        success: true,
        data: tasks.map((task) => task.toDTO()),
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  /**
   * DELETE /tareas/:id
   * Eliminar una tarea
   */
  async eliminar(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      // Ejecutar el caso de uso
      await this.eliminarTareaUseCase.ejecutar(id);

      // Responder con éxito
      res.status(204).send();
    } catch (error) {
      this.handleError(error, res);
    }
  }

  /**
   * PATCH /tareas/:id/archivar
   * Archivar una tarea (marcar como completada)
   */
  async archivar(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      // Ejecutar el caso de uso
      const task = await this.archivarTareaUseCase.ejecutar(id);

      // Responder con éxito
      res.status(200).json({
        success: true,
        data: task.toDTO(),
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  /**
   * Manejo centralizado de errores
   * Convierte errores de dominio a respuestas HTTP
   */
  private handleError(error: any, res: Response): void {
    if (error instanceof DomainError) {
      // Error de dominio - 400 Bad Request
      res.status(400).json({
        success: false,
        error: error.message,
      });
    } else {
      // Error interno - 500
      console.error('Error interno:', error);
      res.status(500).json({
        success: false,
        error: 'Error interno del servidor',
      });
    }
  }
}

/**
 * CAPA DE INFRAESTRUCTURA - Configuración de Rutas
 *
 * Define los endpoints HTTP y mapea a los controladores
 */
import { Router } from 'express';
import { TaskController } from './task.controller';
/**
 * Crear el router de tareas
 * @param taskController - Controlador de tareas (inyectado)
 * @returns Router configurado con todas las rutas
 */
export declare function createTaskRoutes(taskController: TaskController): Router;
//# sourceMappingURL=task.routes.d.ts.map
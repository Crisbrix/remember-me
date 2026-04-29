/**
 * FRONTEND - Modelos de Datos
 * 
 * Interfaces TypeScript que representan la estructura de las tareas
 * en el lado del cliente
 */

/**
 * Modelo: Task
 * Representa una tarea académica
 */
export interface Task {
  id: string;
  title: string;
  status: 'PENDIENTE' | 'COMPLETADA';
  createdAt: Date | string;
  updatedAt: Date | string;
}

/**
 * Modelo: TaskDTO
 * Data Transfer Object para crear una tarea
 */
export interface CreateTaskDTO {
  titulo: string;
}

/**
 * Modelo: ApiResponse
 * Respuesta estándar de la API
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

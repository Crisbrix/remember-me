/**
 * FRONTEND - Servicio de Tareas
 * 
 * Servicio que actúa como cliente HTTP
 * Consume la API del backend
 * Centraliza toda la comunicación con el servidor
 */

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task, CreateTaskDTO, ApiResponse } from '../models/task.model';

/**
 * Servicio: TaskService
 * Responsabilidades:
 * - Consumir los endpoints de la API
 * - Transformar respuestas
 * - Manejar errores HTTP
 */
@Injectable({
  providedIn: 'root',
})
export class TaskService {
  // URL base de la API
  private apiUrl = 'http://localhost:3000/api/tareas';

  constructor(private http: HttpClient) {}

  /**
   * Obtener todas las tareas
   */
  getTasks(): Observable<ApiResponse<Task[]>> {
    return this.http.get<ApiResponse<Task[]>>(this.apiUrl);
  }

  /**
   * Obtener solo las tareas pendientes
   */
  getPendingTasks(): Observable<ApiResponse<Task[]>> {
    return this.http.get<ApiResponse<Task[]>>(`${this.apiUrl}/pendientes`);
  }

  /**
   * Crear una nueva tarea
   * @param title - Título de la tarea
   */
  createTask(title: string): Observable<ApiResponse<Task>> {
    const dto: CreateTaskDTO = { titulo: title };
    return this.http.post<ApiResponse<Task>>(this.apiUrl, dto);
  }

  /**
   * Marcar una tarea como completada
   * @param id - ID de la tarea
   */
  completeTask(id: string): Observable<ApiResponse<Task>> {
    return this.http.patch<ApiResponse<Task>>(`${this.apiUrl}/${id}/completar`, {});
  }

  /**
   * Archivar una tarea
   * @param id - ID de la tarea
   */
  archiveTask(id: string): Observable<ApiResponse<Task>> {
    return this.http.patch<ApiResponse<Task>>(`${this.apiUrl}/${id}/archivar`, {});
  }

  /**
   * Eliminar una tarea
   * @param id - ID de la tarea
   */
  deleteTask(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

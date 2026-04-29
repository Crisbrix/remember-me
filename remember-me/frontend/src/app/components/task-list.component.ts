/**
 * FRONTEND - Componente: Lista de Tareas
 * 
 * Responsabilidades:
 * - Mostrar lista de tareas
 * - Permitir marcar como completada
 * - Permitir eliminar tareas
 * - Filtrar tareas
 */

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../models/task.model';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="task-list-container">
      <div class="filter-tabs">
        <button
          class="tab"
          [class.active]="filter === 'all'"
          (click)="setFilter('all')"
        >
          Todas ({{ tasks.length }})
        </button>
        <button
          class="tab"
          [class.active]="filter === 'pending'"
          (click)="setFilter('pending')"
        >
          Pendientes ({{ pendingCount }})
        </button>
        <button
          class="tab"
          [class.active]="filter === 'completed'"
          (click)="setFilter('completed')"
        >
          Completadas ({{ completedCount }})
        </button>
      </div>

      <div *ngIf="loading" class="loading">
        Cargando tareas...
      </div>

      <div *ngIf="!loading && filteredTasks.length === 0" class="empty-state">
        <p>No hay tareas para mostrar</p>
      </div>

      <div *ngIf="!loading && filteredTasks.length > 0" class="tasks">
        <div
          *ngFor="let task of filteredTasks"
          class="task-item"
          [class.completed]="task.status === 'COMPLETADA'"
        >
          <div class="task-content">
            <input
              type="checkbox"
              [checked]="task.status === 'COMPLETADA'"
              (change)="toggleTaskStatus(task)"
              class="task-checkbox"
            />
            <div class="task-info">
              <h3 class="task-title">{{ task.title }}</h3>
              <p class="task-meta">
                <span class="status" [class.pending]="task.status === 'PENDIENTE'">
                  {{ task.status }}
                </span>
                <span class="created">
                  {{ formatDate(task.createdAt) }}
                </span>
              </p>
            </div>
          </div>

          <div class="task-actions">
            <button class="btn-delete" (click)="deleteTask(task.id)">
              Eliminar
            </button>
          </div>
        </div>
      </div>

      <div *ngIf="errorMessage" class="error-message">
        {{ errorMessage }}
      </div>
    </div>
  `,
  styles: [
    `
      .task-list-container {
        background: white;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }

      .filter-tabs {
        display: flex;
        gap: 10px;
        margin-bottom: 20px;
        border-bottom: 1px solid #e0e0e0;
      }

      .tab {
        background: none;
        border: none;
        padding: 10px 15px;
        cursor: pointer;
        color: #666;
        border-bottom: 3px solid transparent;
        transition: all 0.3s;
        font-weight: 500;
      }

      .tab:hover {
        color: #007bff;
      }

      .tab.active {
        color: #007bff;
        border-bottom-color: #007bff;
      }

      .loading {
        text-align: center;
        padding: 40px 20px;
        color: #999;
      }

      .empty-state {
        text-align: center;
        padding: 40px 20px;
        color: #999;
      }

      .tasks {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .task-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px;
        background: #f8f9fa;
        border-radius: 6px;
        border-left: 4px solid #ffc107;
        transition: all 0.3s;
      }

      .task-item:hover {
        background: #e9ecef;
      }

      .task-item.completed {
        border-left-color: #28a745;
        opacity: 0.7;
      }

      .task-content {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        flex: 1;
      }

      .task-checkbox {
        width: 20px;
        height: 20px;
        margin-top: 2px;
        cursor: pointer;
      }

      .task-info {
        flex: 1;
      }

      .task-title {
        margin: 0 0 8px 0;
        font-size: 16px;
        color: #333;
      }

      .task-item.completed .task-title {
        text-decoration: line-through;
        color: #999;
      }

      .task-meta {
        margin: 0;
        font-size: 12px;
        color: #999;
        display: flex;
        gap: 15px;
      }

      .status {
        display: inline-block;
        padding: 2px 8px;
        border-radius: 3px;
        background: #ffc107;
        color: white;
        font-size: 11px;
        font-weight: bold;
      }

      .status.pending {
        background: #ffc107;
      }

      .task-item.completed .status {
        background: #28a745;
      }

      .created {
        color: #999;
      }

      .task-actions {
        display: flex;
        gap: 8px;
      }

      .btn-delete {
        background: #dc3545;
        color: white;
        border: none;
        padding: 8px 12px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 12px;
        transition: background 0.3s;
      }

      .btn-delete:hover {
        background: #c82333;
      }

      .error-message {
        color: #721c24;
        background: #f8d7da;
        border: 1px solid #f5c6cb;
        padding: 12px;
        border-radius: 4px;
        margin-top: 15px;
      }
    `,
  ],
})
export class TaskListComponent {
  @Input() tasks: Task[] = [];

  filter: 'all' | 'pending' | 'completed' = 'all';
  loading = false;
  errorMessage = '';

  constructor(private taskService: TaskService) {}

  get filteredTasks(): Task[] {
    switch (this.filter) {
      case 'pending':
        return this.tasks.filter((t) => t.status === 'PENDIENTE');
      case 'completed':
        return this.tasks.filter((t) => t.status === 'COMPLETADA');
      default:
        return this.tasks;
    }
  }

  get pendingCount(): number {
    return this.tasks.filter((t) => t.status === 'PENDIENTE').length;
  }

  get completedCount(): number {
    return this.tasks.filter((t) => t.status === 'COMPLETADA').length;
  }

  setFilter(newFilter: 'all' | 'pending' | 'completed'): void {
    this.filter = newFilter;
  }

  toggleTaskStatus(task: Task): void {
    if (task.status === 'PENDIENTE') {
      this.taskService.completeTask(task.id).subscribe({
        next: (response: any) => {
          if (response.success && response.data) {
            task.status = response.data.status;
          }
        },
        error: () => {
          this.errorMessage = 'Error al actualizar la tarea';
        },
      });
    }
  }

  deleteTask(taskId: string): void {
    if (confirm('¿Estás seguro de que deseas eliminar esta tarea?')) {
      this.taskService.deleteTask(taskId).subscribe({
        next: () => {
          this.tasks = this.tasks.filter((t) => t.id !== taskId);
        },
        error: () => {
          this.errorMessage = 'Error al eliminar la tarea';
        },
      });
    }
  }

  formatDate(date: Date | string): string {
    const d = new Date(date);
    return d.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
}

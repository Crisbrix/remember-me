/**
 * FRONTEND - Componente: Crear Tarea
 * 
 * Responsabilidades:
 * - Mostrar formulario para crear tarea
 * - Validar entrada del usuario
 * - Llamar al servicio
 * - Notificar al componente padre
 */

import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-create-task',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="create-task-container">
      <h2>Crear Nueva Tarea</h2>
      <form (ngSubmit)="onSubmit()" #taskForm="ngForm">
        <div class="form-group">
          <label for="title">Título de la tarea:</label>
          <input
            type="text"
            id="title"
            name="title"
            [(ngModel)]="taskTitle"
            placeholder="Ingresa el título de tu tarea"
            required
            [disabled]="loading"
          />
        </div>

        <div class="form-actions">
          <button type="submit" [disabled]="loading || !taskTitle.trim()">
            {{ loading ? 'Creando...' : 'Crear Tarea' }}
          </button>
        </div>

        <div *ngIf="errorMessage" class="error-message">
          {{ errorMessage }}
        </div>

        <div *ngIf="successMessage" class="success-message">
          {{ successMessage }}
        </div>
      </form>
    </div>
  `,
  styles: [
    `
      .create-task-container {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 8px;
        margin-bottom: 30px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }

      h2 {
        color: #333;
        margin-bottom: 20px;
        font-size: 1.5em;
      }

      .form-group {
        margin-bottom: 15px;
      }

      label {
        display: block;
        margin-bottom: 8px;
        color: #555;
        font-weight: 500;
      }

      input[type='text'] {
        width: 100%;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 14px;
        box-sizing: border-box;
      }

      input[type='text']:focus {
        outline: none;
        border-color: #007bff;
        box-shadow: 0 0 5px rgba(0, 123, 255, 0.3);
      }

      input[type='text']:disabled {
        background-color: #e9ecef;
        cursor: not-allowed;
      }

      .form-actions {
        margin-top: 20px;
      }

      button {
        background: #28a745;
        color: white;
        padding: 10px 20px;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
        font-weight: 500;
        transition: background 0.3s;
      }

      button:hover:not(:disabled) {
        background: #218838;
      }

      button:disabled {
        background: #ccc;
        cursor: not-allowed;
      }

      .error-message {
        color: #721c24;
        background: #f8d7da;
        border: 1px solid #f5c6cb;
        padding: 12px;
        border-radius: 4px;
        margin-top: 10px;
      }

      .success-message {
        color: #155724;
        background: #d4edda;
        border: 1px solid #c3e6cb;
        padding: 12px;
        border-radius: 4px;
        margin-top: 10px;
      }
    `,
  ],
})
export class CreateTaskComponent {
  @Output() taskCreated = new EventEmitter<void>();

  taskTitle = '';
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private taskService: TaskService) {}

  onSubmit(): void {
    if (!this.taskTitle.trim()) {
      this.errorMessage = 'El título no puede estar vacío';
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.taskService.createTask(this.taskTitle).subscribe({
      next: (response: any) => {
        if (response.success) {
          this.successMessage = '✓ Tarea creada exitosamente';
          this.taskTitle = '';
          setTimeout(() => {
            this.successMessage = '';
            this.taskCreated.emit();
          }, 1500);
        }
        this.loading = false;
      },
      error: (error: any) => {
        this.errorMessage = error.error?.error || 'Error al crear la tarea';
        this.loading = false;
      },
    });
  }
}

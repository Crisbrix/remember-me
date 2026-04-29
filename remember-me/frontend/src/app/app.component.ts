/**
 * FRONTEND - Componente Principal (App)
 * 
 * Orquesta todos los componentes
 * Maneja la lógica principal de la aplicación
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from './models/task.model';
import { TaskService } from './services/task.service';
import { CreateTaskComponent } from './components/create-task.component';
import { TaskListComponent } from './components/task-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, CreateTaskComponent, TaskListComponent],
  template: `
    <div class="app-container">
      <header class="app-header">
        <div class="header-content">
          <h1>Remember Me</h1>
          <p>Organiza y gestiona tus tareas personales</p>
        </div>
      </header>

      <main class="app-content">
        <div class="container">
          <app-create-task (taskCreated)="onTaskCreated()"></app-create-task>

          <div class="stats">
            <div class="stat-box">
              <span class="stat-number">{{ totalTasks }}</span>
              <span class="stat-label">Total</span>
            </div>
            <div class="stat-box pending">
              <span class="stat-number">{{ pendingTasks }}</span>
              <span class="stat-label">Pendientes</span>
            </div>
            <div class="stat-box completed">
              <span class="stat-number">{{ completedTasks }}</span>
              <span class="stat-label">Completadas</span>
            </div>
          </div>

          <app-task-list [tasks]="tasks"></app-task-list>
        </div>
      </main>

      <footer class="app-footer">
        <p>
          Arquitectura Hexagonal | Backend: Node.js + Express | Frontend: Angular
        </p>
        <p>© 2024 Gestor de Tareas Académicas</p>
      </footer>
    </div>
  `,
  styles: [
    `
      :host {
        --primary-color: #007bff;
        --secondary-color: #6c757d;
        --success-color: #28a745;
        --danger-color: #dc3545;
        --warning-color: #ffc107;
        --light-bg: #f8f9fa;
        --border-color: #dee2e6;
      }

      .app-container {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        background: var(--light-bg);
      }

      .app-header {
        background: linear-gradient(135deg, var(--primary-color), #0056b3);
        color: white;
        padding: 40px 20px;
        text-align: center;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      }

      .header-content h1 {
        margin: 0 0 10px 0;
        font-size: 2.5em;
        font-weight: 700;
      }

      .header-content p {
        margin: 0;
        font-size: 1.1em;
        opacity: 0.9;
      }

      .app-content {
        flex: 1;
        padding: 40px 20px;
      }

      .container {
        max-width: 800px;
        margin: 0 auto;
      }

      .stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 15px;
        margin: 30px 0;
      }

      .stat-box {
        background: white;
        padding: 20px;
        border-radius: 8px;
        text-align: center;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        border-top: 4px solid var(--secondary-color);
      }

      .stat-box.pending {
        border-top-color: var(--warning-color);
      }

      .stat-box.completed {
        border-top-color: var(--success-color);
      }

      .stat-number {
        display: block;
        font-size: 2em;
        font-weight: 700;
        color: var(--primary-color);
        margin-bottom: 5px;
      }

      .stat-label {
        display: block;
        font-size: 0.9em;
        color: var(--secondary-color);
      }

      .app-footer {
        background: #333;
        color: white;
        padding: 20px;
        text-align: center;
        border-top: 1px solid var(--border-color);
      }

      .app-footer p {
        margin: 5px 0;
        font-size: 0.9em;
      }

      @media (max-width: 600px) {
        .app-header {
          padding: 20px;
        }

        .header-content h1 {
          font-size: 1.8em;
        }

        .header-content p {
          font-size: 1em;
        }

        .app-content {
          padding: 20px 10px;
        }

        .stats {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class AppComponent implements OnInit {
  tasks: Task[] = [];
  loading = false;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;
    this.taskService.getTasks().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.tasks = response.data;
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error cargando tareas:', error);
        this.loading = false;
      },
    });
  }

  onTaskCreated(): void {
    this.loadTasks();
  }

  get totalTasks(): number {
    return this.tasks.length;
  }

  get pendingTasks(): number {
    return this.tasks.filter((t) => t.status === 'PENDIENTE').length;
  }

  get completedTasks(): number {
    return this.tasks.filter((t) => t.status === 'COMPLETADA').length;
  }
}

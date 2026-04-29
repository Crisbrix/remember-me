/**
 * PUNTO DE ENTRADA - Inyección de Dependencias y Arranque del Servidor
 * 
 * Responsabilidades:
 * - Crear instancias de todos los componentes
 * - Inyectar dependencias
 * - Configurar Express
 * - Arrancar el servidor
 */

import express from 'express';
import { RepositorioEnMemoria } from './infrastructure/adapters/output/repositorio-en-memoria.adapter';
import { CrearTareaUseCase } from './application/use-cases/crear-tarea.use-case';
import { ListarTareasUseCase } from './application/use-cases/listar-tareas.use-case';
import { CompletarTareaUseCase } from './application/use-cases/completar-tarea.use-case';
import { ObtenerPendientesUseCase } from './application/use-cases/obtener-pendientes.use-case';
import { EliminarTareaUseCase } from './application/use-cases/eliminar-tarea.use-case';
import { ArchivarTareaUseCase } from './application/use-cases/archivar-tarea.use-case';
import { TaskController } from './infrastructure/adapters/input/task.controller';
import { createTaskRoutes } from './infrastructure/adapters/input/task.routes';

/**
 * Bootstrapping de la aplicación
 * Aquí es donde se "cablean" todas las dependencias
 */
function initializeApp() {
  // ========== CAPA DE INFRAESTRUCTURA ==========
  // Instanciar el repositorio
  const taskRepository = new RepositorioEnMemoria();

  // ========== CAPA DE APLICACIÓN ==========
  // Instanciar los casos de uso
  const crearTareaUseCase = new CrearTareaUseCase(taskRepository);
  const listarTareasUseCase = new ListarTareasUseCase(taskRepository);
  const completarTareaUseCase = new CompletarTareaUseCase(taskRepository);
  const obtenerPendientesUseCase = new ObtenerPendientesUseCase(taskRepository);
  const eliminarTareaUseCase = new EliminarTareaUseCase(taskRepository);
  const archivarTareaUseCase = new ArchivarTareaUseCase(taskRepository);

  // Instanciar el controlador
  const taskController = new TaskController(
    crearTareaUseCase,
    listarTareasUseCase,
    completarTareaUseCase,
    obtenerPendientesUseCase,
    eliminarTareaUseCase,
    archivarTareaUseCase,
  );

  // ========== CONFIGURACIÓN DE EXPRESS ==========
  const app = express();

  // Middleware
  app.use(express.json());

  // CORS habilitado para el frontend
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') {
      res.sendStatus(200);
    } else {
      next();
    }
  });

  // Rutas
  app.use('/api/tareas', createTaskRoutes(taskController));

  // Health check
  app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
  });

  // Ruta raíz
  app.get('/', (req, res) => {
    res.json({
      message: 'API de Remember Me',
      version: '1.0.0',
      architecture: 'Hexagonal',
      endpoints: {
        crear: 'POST /api/tareas',
        listar: 'GET /api/tareas',
        pendientes: 'GET /api/tareas/pendientes',
        completar: 'PATCH /api/tareas/:id/completar',
        archivar: 'PATCH /api/tareas/:id/archivar',
        eliminar: 'DELETE /api/tareas/:id',
      },
    });
  });

  return app;
}

// ========== ARRANCAR EL SERVIDOR ==========
const PORT = process.env.PORT || 3000;
const app = initializeApp();

app.listen(PORT, () => {
  console.log(`
========================================
   SERVIDOR DE GESTIÓN DE TAREAS INICIADO   
========================================
   Puerto: ${PORT}
   Arquitectura: Hexagonal                  
   Endpoint: http://localhost:${PORT}       
========================================
  `);
});

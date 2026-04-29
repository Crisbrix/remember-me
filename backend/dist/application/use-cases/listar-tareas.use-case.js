"use strict";
/**
 * CAPA DE APLICACIÓN - Caso de Uso: ListarTareas
 *
 * Orquesta la obtención de todas las tareas
 * Implementa la interfaz ListarTareasInputPort
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListarTareasUseCase = void 0;
/**
 * Caso de Uso: ListarTareas
 * Responsabilidades:
 * - Recuperar todas las tareas del repositorio
 * - Retornarlas al adaptador de entrada
 */
class ListarTareasUseCase {
    /**
     * Constructor con inyección de dependencias
     * @param taskRepository - Repositorio de tareas (inyectado)
     */
    constructor(taskRepository) {
        this.taskRepository = taskRepository;
    }
    /**
     * Ejecutar el caso de uso
     * @returns Array de todas las tareas
     */
    async ejecutar() {
        // Recuperar todas las tareas del repositorio
        return await this.taskRepository.findAll();
    }
}
exports.ListarTareasUseCase = ListarTareasUseCase;
//# sourceMappingURL=listar-tareas.use-case.js.map
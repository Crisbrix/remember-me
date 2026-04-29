"use strict";
/**
 * CAPA DE APLICACIÓN - Caso de Uso: ObtenerPendientes
 *
 * Orquesta la obtención de solo las tareas pendientes
 * Implementa la interfaz ObtenerPendientesInputPort
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ObtenerPendientesUseCase = void 0;
/**
 * Caso de Uso: ObtenerPendientes
 * Responsabilidades:
 * - Recuperar solo las tareas pendientes del repositorio
 * - Retornarlas al adaptador de entrada
 */
class ObtenerPendientesUseCase {
    /**
     * Constructor con inyección de dependencias
     * @param taskRepository - Repositorio de tareas (inyectado)
     */
    constructor(taskRepository) {
        this.taskRepository = taskRepository;
    }
    /**
     * Ejecutar el caso de uso
     * @returns Array de tareas pendientes
     */
    async ejecutar() {
        // Recuperar solo las tareas con estado PENDIENTE
        return await this.taskRepository.findPending();
    }
}
exports.ObtenerPendientesUseCase = ObtenerPendientesUseCase;
//# sourceMappingURL=obtener-pendientes.use-case.js.map
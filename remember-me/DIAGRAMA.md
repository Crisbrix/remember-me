# 🏗️ DIAGRAMA DE ARQUITECTURA HEXAGONAL

## Arquitectura General

```
┌─────────────────────────────────────────────────────────────────────┐
│                                                                     │
│                        CLIENTE (NAVEGADOR)                          │
│                          Angular App                                │
│                                                                     │
└────────────────────────────────────┬──────────────────────────────┘
                                      │
                                      │ HTTP REST
                                      │
┌─────────────────────────────────────▼──────────────────────────────┐
│                        🌐 ADAPTADOR DE ENTRADA                     │
│                      (TaskController - Express)                    │
│                                                                     │
│   POST /tareas         GET /tareas        DELETE /tareas/:id       │
│   PATCH /tareas/:id                                                │
└────────────────────────────────────┬──────────────────────────────┘
                                      │
                     ┌────────────────┴────────────────┐
                     │                                 │
                     ▼                                 ▼
        ┌─────────────────────────────┐   ┌──────────────────────────┐
        │   🔧 CAPA DE APLICACIÓN      │   │  🔧 CAPA DE APLICACIÓN   │
        │    (Use Cases / Orquesta)    │   │   (Use Cases / Orquesta) │
        │                              │   │                          │
        │  CrearTareaUseCase           │   │  ObtenerPendientesUseCase│
        │  ListarTareasUseCase         │   │  CompletarTareaUseCase   │
        │  ...                         │   │  EliminarTareaUseCase    │
        └──────────────┬───────────────┘   └────────┬─────────────────┘
                       │                            │
                       └──────────────┬─────────────┘
                                      │
                      ┌───────────────┴────────────┐
                      │                            │
                      ▼                            ▼
        ┌───────────────────────────┐  ┌─────────────────────────────┐
        │   🎯 CAPA DE DOMINIO       │  │   🔌 PUERTO DE SALIDA       │
        │   (Lógica de Negocio)      │  │  (TaskRepositoryPort)       │
        │                            │  │                             │
        │   Entity: Task             │  │   • save(task)              │
        │   • getId()                │  │   • findById(id)            │
        │   • getTitle()             │  │   • findAll()               │
        │   • getStatus()            │  │   • update(task)            │
        │   • markAsCompleted()      │  │   • delete(id)              │
        │   • isCompleted()          │  │   • findPending()           │
        │                            │  │   • findCompleted()         │
        │   ValueObjects:            │  │                             │
        │   • TaskTitle              │  └────────────┬────────────────┘
        │   • TaskStatusVO           │               │
        │                            │               │ Implementación
        │   Errors:                  │               │
        │   • EmptyTitleError        │   ┌───────────▼──────────────┐
        │   • InvalidStatusError     │   │  📦 ADAPTADOR DE SALIDA   │
        │   • TaskNotFoundError      │   │  (RepositorioEnMemoria)  │
        │                            │   │                          │
        └────────────────────────────┘   │  Map<id, Task>           │
                                         │  save()                  │
                                         │  findById()              │
                                         │  findAll()               │
                                         │  ...                     │
                                         │                          │
                                         └──────────────────────────┘
```

---

## Flujo de Crear Tarea

```
┌──────────────┐
│   Cliente    │
└──────┬───────┘
       │ POST /api/tareas
       │ { titulo: "Estudiar" }
       │
       ▼
┌──────────────────────────────────────┐
│   TaskController (Adaptador HTTP)    │
│                                      │
│  1. Recibe solicitud                 │
│  2. Valida entrada HTTP              │
│  3. Llama CrearTareaUseCase          │
└────────────┬─────────────────────────┘
             │
             ▼
┌──────────────────────────────────────┐
│  CrearTareaUseCase (Orquestador)     │
│                                      │
│  1. Llama Task.create(titulo)        │
│  2. Llama repository.save(task)      │
│  3. Retorna task                     │
└────────┬─────────────────────────────┘
         │
         ├─────────────┬────────────────┐
         │             │                │
         ▼             ▼                ▼
    ┌─────────┐   ┌────────┐   ┌───────────────┐
    │ Domain  │   │ Output │   │ Error Handler │
    │         │   │ Port   │   │               │
    │Task.    │   │        │   │ Captura       │
    │create() │   │save()  │   │ excepciones   │
    │         │   │        │   │               │
    │Valida   │   │Guarda  │   │Mapea a HTTP   │
    │título   │   │en Map  │   │              │
    │         │   │        │   │              │
    └─────────┘   └────────┘   └───────────────┘
         │             │                │
         └─────────────┴────────────────┘
                   │
                   ▼
         ┌───────────────────┐
         │ HTTP Response     │
         │                   │
         │ 201 Created       │
         │ { success: true,  │
         │   data: { ... }   │
         │ }                 │
         └───────────────────┘
```

---

## Capas en Detalle

### 1️⃣ CAPA DE DOMINIO (Domain Layer)

```
┌──────────────────────────────────────────────────────────┐
│                                                          │
│              🎯 LÓGICA DE NEGOCIO PURA                  │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │  Entity: Task                                      │ │
│  │  ─────────────────────────────────────────────────  │ │
│  │  - id: string (único)                             │ │
│  │  - title: TaskTitle (Value Object)                │ │
│  │  - status: TaskStatusVO (Value Object)            │ │
│  │  - createdAt: Date                                │ │
│  │  - updatedAt: Date                                │ │
│  │                                                    │ │
│  │  Métodos:                                         │ │
│  │  + create(title: string): Task                   │ │
│  │  + restore(...): Task                            │ │
│  │  + markAsCompleted(): void                       │ │
│  │  + markAsPending(): void                         │ │
│  │  + changeTitle(title: string): void              │ │
│  │  + isCompleted(): boolean                        │ │
│  │  + toDTO(): object                               │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │  Value Object: TaskTitle                           │ │
│  │  ─────────────────────────────────────────────────  │ │
│  │  - value: string (privado)                        │ │
│  │  + getValue(): string                             │ │
│  │  + equals(other): boolean                         │ │
│  │  ✓ Valida que no esté vacío en constructor       │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │  Value Object: TaskStatusVO                        │ │
│  │  ─────────────────────────────────────────────────  │ │
│  │  - value: TaskStatus (PENDIENTE | COMPLETADA)    │ │
│  │  + getValue(): TaskStatus                         │ │
│  │  + isCompleted(): boolean                         │ │
│  │  + isPending(): boolean                           │ │
│  │  + equals(other): boolean                         │ │
│  │  ✓ Valida estado en constructor                  │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │  Excepciones (Errores de Dominio)                 │ │
│  │  ─────────────────────────────────────────────────  │ │
│  │  • DomainError (base)                             │ │
│  │  • EmptyTitleError                                │ │
│  │  • InvalidStatusError                             │ │
│  │  • TaskNotFoundError                              │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ⚠️ RESTRICCIONES:                                      │
│  ✗ No importa Express, Angular, Prisma, etc.          │
│  ✗ No tiene HttpRequest/Response                       │
│  ✗ No conoce de bases de datos                        │
│  ✓ Completamente testeable                            │
│  ✓ Enfocado en reglas de negocio                      │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

### 2️⃣ CAPA DE APLICACIÓN (Application Layer)

```
┌──────────────────────────────────────────────────────────┐
│                                                          │
│           🔧 ORQUESTACIÓN Y COORDINACIÓN                │
│                                                          │
│  ┌─ PUERTOS DE ENTRADA (Input Ports) ──────────────┐   │
│  │                                                  │   │
│  │  interface CrearTareaInputPort {                │   │
│  │    ejecutar(titulo: string): Promise<Task>     │   │
│  │  }                                               │   │
│  │                                                  │   │
│  │  interface ListarTareasInputPort {              │   │
│  │    ejecutar(): Promise<Task[]>                 │   │
│  │  }                                               │   │
│  │                                                  │   │
│  │  interface CompletarTareaInputPort {            │   │
│  │    ejecutar(id: string): Promise<Task>         │   │
│  │  }                                               │   │
│  │                                                  │   │
│  │  interface ObtenerPendientesInputPort {         │   │
│  │    ejecutar(): Promise<Task[]>                 │   │
│  │  }                                               │   │
│  │                                                  │   │
│  │  interface EliminarTareaInputPort {             │   │
│  │    ejecutar(id: string): Promise<void>         │   │
│  │  }                                               │   │
│  │                                                  │   │
│  │  interface ArchivarTareaInputPort {             │   │
│  │    ejecutar(id: string): Promise<Task>         │   │
│  │  }                                               │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌─ CASOS DE USO (Use Cases) ──────────────────────┐   │
│  │                                                  │   │
│  │  class CrearTareaUseCase implements             │   │
│  │        CrearTareaInputPort {                    │   │
│  │    constructor(repo: TaskRepositoryPort) {}    │   │
│  │    async ejecutar(titulo: string) {             │   │
│  │      const task = Task.create(titulo)           │   │
│  │      await this.repo.save(task)                │   │
│  │      return task                                │   │
│  │    }                                             │   │
│  │  }                                               │   │
│  │                                                  │   │
│  │  (Más casos de uso...)                         │   │
│  │                                                  │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌─ PUERTOS DE SALIDA (Output Ports) ──────────────┐   │
│  │                                                  │   │
│  │  interface TaskRepositoryPort {                 │   │
│  │    save(task: Task): Promise<void>             │   │
│  │    findById(id: string): Promise<Task | null>  │   │
│  │    findAll(): Promise<Task[]>                  │   │
│  │    update(task: Task): Promise<void>           │   │
│  │    delete(id: string): Promise<void>           │   │
│  │    findPending(): Promise<Task[]>              │   │
│  │    findCompleted(): Promise<Task[]>            │   │
│  │  }                                               │   │
│  │                                                  │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ⚠️ CARACTERÍSTICAS:                                    │
│  ✓ Implementa puertos (interfaces)                    │
│  ✓ Inyecta dependencias en constructor              │
│  ✓ Usa dominio para validaciones                     │
│  ✓ Agnóstica a HTTP y BD                            │
│  ✗ No tiene detalles técnicos                       │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

### 3️⃣ CAPA DE INFRAESTRUCTURA (Infrastructure Layer)

```
┌────────────────────────────────────────────────────────────┐
│                                                            │
│         🌐 ADAPTADORES Y DETALLES TÉCNICOS               │
│                                                            │
│  ┌─ ADAPTADORES DE ENTRADA ─────────────────────────────┐ │
│  │                                                       │ │
│  │  HTTP/REST (Express)                                │ │
│  │  ┌──────────────────────────────────────────────┐  │ │
│  │  │  class TaskController {                      │  │ │
│  │  │    constructor(                              │  │ │
│  │  │      crearUC: CrearTareaInputPort,          │  │ │
│  │  │      listarUC: ListarTareasInputPort,        │  │ │
│  │  │      ... (más casos de uso)                  │  │ │
│  │  │    ) {}                                       │  │ │
│  │  │                                               │  │ │
│  │  │    async crear(req, res) {                   │  │ │
│  │  │      const { titulo } = req.body             │  │ │
│  │  │      // Validar entrada HTTP                 │  │ │
│  │  │      const task = await this.crearUC(titulo) │  │ │
│  │  │      res.status(201).json({ data: task })    │  │ │
│  │  │    }                                           │  │ │
│  │  │                                               │  │ │
│  │  │    async listar(req, res) { ... }           │  │ │
│  │  │    async completar(req, res) { ... }        │  │ │
│  │  │    // ... más métodos                        │  │ │
│  │  │  }                                            │  │ │
│  │  │                                               │  │ │
│  │  │  router.post('/tareas', controller.crear)    │  │ │
│  │  │  router.get('/tareas', controller.listar)    │  │ │
│  │  │  router.patch('/tareas/:id/completar')       │  │ │
│  │  │  router.delete('/tareas/:id')                │  │ │
│  │  │  // ... más rutas                            │  │ │
│  │  └──────────────────────────────────────────────┘  │ │
│  │                                                       │ │
│  │  GraphQL (futuro)                                  │ │
│  │  gRPC (futuro)                                     │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                            │
│  ┌─ ADAPTADORES DE SALIDA ──────────────────────────────┐ │
│  │                                                       │ │
│  │  Implementación 1: En Memoria (Actual)              │ │
│  │  ┌──────────────────────────────────────────────┐   │ │
│  │  │  class RepositorioEnMemoria implements       │   │ │
│  │  │        TaskRepositoryPort {                  │   │ │
│  │  │    private tasks: Map<string, Task> = ...    │   │ │
│  │  │                                               │   │ │
│  │  │    async save(task: Task) {                  │   │ │
│  │  │      this.tasks.set(task.getId(), task)     │   │ │
│  │  │    }                                           │   │ │
│  │  │                                               │   │ │
│  │  │    async findById(id: string) {              │   │ │
│  │  │      return this.tasks.get(id) || null       │   │ │
│  │  │    }                                           │   │ │
│  │  │                                               │   │ │
│  │  │    async findAll() {                         │   │ │
│  │  │      return Array.from(this.tasks.values())  │   │ │
│  │  │    }                                           │   │ │
│  │  │                                               │   │ │
│  │  │    // ... más métodos                        │   │ │
│  │  │  }                                            │   │ │
│  │  └──────────────────────────────────────────────┘   │ │
│  │                                                       │ │
│  │  Implementación 2: PostgreSQL (futuro)              │ │
│  │  Implementación 3: MongoDB (futuro)                 │ │
│  │  Implementación 4: Firebase (futuro)                │ │
│  │                                                       │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                            │
│  ┌─ INYECCIÓN DE DEPENDENCIAS ──────────────────────────┐ │
│  │                                                       │ │
│  │  // Bootstrap (index.ts)                            │ │
│  │  const repo = new RepositorioEnMemoria()            │ │
│  │  const crearUC = new CrearTareaUseCase(repo)        │ │
│  │  const controller = new TaskController(             │ │
│  │    crearUC, listarUC, completarUC, ...              │ │
│  │  )                                                   │ │
│  │                                                       │ │
│  │  app.use('/api', createRoutes(controller))          │ │
│  │                                                       │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                            │
│  ⚠️ CARACTERÍSTICAS:                                      │
│  ✓ Implementa interfaces (puertos)                      │
│  ✓ Contiene todos los frameworks                       │
│  ✓ Fácil de cambiar (BD, HTTP, etc.)                   │
│  ✓ Los casos de uso no conocen estos detalles         │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

---

## 🔄 Dependencias de Capas

```
     DEPENDENCIAS → APUNTAN HACIA EL DOMINIO

┌──────────┐
│Domain    │  ← No depende de nada
└──────────┘

┌──────────────┐
│Application   │  ← Depende del Domain
│              │    (importa entidades, errores)
└──────────────┘

┌──────────────────────┐
│Infrastructure        │  ← Depende de Application + Domain
│                      │    (implementa puertos, usa casos de uso)
└──────────────────────┘
```

---

## 🎯 Resumen Visual

```
       CLIENTE (Angular)
              ↓ HTTP REST
    ┌─────────────────────┐
    │  ADAPTADOR ENTRADA  │ ← Responde HTTP
    │  (Controller)       │
    └──────────┬──────────┘
               ↓
    ┌─────────────────────┐
    │  CASO DE USO        │ ← Orquesta
    │  (Use Case)         │
    └──────────┬──────────┘
               ↓
    ┌─────────────────────┐
    │  DOMINIO            │ ← Lógica pura
    │  (Entity, V.O.)     │
    └──────────┬──────────┘
               ↓
    ┌─────────────────────┐
    │  ADAPTADOR SALIDA   │ ← Persiste
    │  (Repository)       │
    └─────────────────────┘

```

---

**Diagrama:** Arquitectura Hexagonal - 2024

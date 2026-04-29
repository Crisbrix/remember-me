# Remember Me - Guía de Ejecución

## Requisitos Previos

Asegúrate de tener instalados:

- **Node.js**: v16.0.0 o superior
- **npm**: v7.0.0 o superior
- **Git**: Para controlar versiones (opcional)

### Verificar instalación

```bash
node --version    # Debería mostrar v16.0.0+
npm --version     # Debería mostrar v7.0.0+
```

---

## Estructura de Carpetas

```
remember-me/
├── backend/           # Código del servidor
│   ├── src/
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/          # Código de Angular
│   ├── src/
│   ├── package.json
│   └── angular.json
│
├── README.md         # Guía de ejecución
└── DIAGRAMA.md       # Diagramas
```

---

## Instalación Paso a Paso

### PASO 1: Instalar dependencias del BACKEND

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
cd backend
npm install
```

**¿Qué hace?**
- Descarga todas las dependencias (Express, TypeScript, uuid, etc.)
- Crea la carpeta `node_modules/`

**Salida esperada:**
```
added 123 packages in 2.34s
```

---

### PASO 2: Instalar dependencias del FRONTEND

Abre OTRA terminal en la carpeta del proyecto:

```bash
cd frontend
npm install
```

**¿Qué hace?**
- Descarga las dependencias de Angular
- Crea la carpeta `node_modules/`

**Salida esperada:**
```
added 456 packages in 3.45s
```

---

## Ejecutar la Aplicación

### OPCIÓN A: Ejecutar en Modo Desarrollo

#### Terminal 1 - BACKEND

```bash
cd backend
npm run dev
```

**Salida esperada:**
```
========================================
   SERVIDOR DE GESTIÓN DE TAREAS INICIADO   
========================================
   Puerto: 3000
   Arquitectura: Hexagonal                  
   Endpoint: http://localhost:3000          
========================================
```

**El servidor está corriendo**

#### Terminal 2 - FRONTEND

```bash
cd frontend
npm start
```

**Salida esperada:**
```
Compiled successfully
Built at: Apr 28 2024, 10:30:00 AM

  Application bundle generated successfully
  localhost:4200
```

**Abre tu navegador** → http://localhost:4200

---

### OPCIÓN B: Construir para Producción

#### Backend

```bash
cd backend

# Compilar TypeScript a JavaScript
npm run build

# Iniciar servidor compilado
npm start
```

#### Frontend

```bash
cd frontend

# Compilar para producción
npm run build

# Los archivos están en: frontend/dist/
```

---

## Verificar que Todo Funciona

### 1. Verificar Backend

```bash
# En tu terminal, abre una nueva ventana:
curl http://localhost:3000/health
```

**Respuesta esperada:**
```json
{"status":"ok","timestamp":"2024-04-28T10:30:00.000Z"}
```

### 2. Crear una tarea (Backend)

```bash
curl -X POST http://localhost:3000/api/tareas \
  -H "Content-Type: application/json" \
  -d '{"titulo": "Mi primera tarea"}'
```

**Respuesta esperada:**
```json
{
  "success":true,
  "data":{
    "id":"...",
    "title":"Mi primera tarea",
    "status":"PENDIENTE",
    "createdAt":"...",
    "updatedAt":"..."
  }
}
```

### 3. Verificar Frontend

- Abre http://localhost:4200 en tu navegador
- Deberías ver la interfaz de gestión de tareas
- Intenta crear una tarea en el formulario

---

## Flujo Completo de Prueba

### 1. Crear una Tarea

En la UI de Angular (http://localhost:4200):
- Escribe el título: "Estudiar Arquitectura Hexagonal"
- Haz clic en "Crear Tarea"
- Debería aparecer en la lista

### 2. Ver la Tarea

- Verás la tarea en la lista
- Estado: PENDIENTE
- Fecha de creación

### 3. Marcar como Completada

- Haz clic en el checkbox de la tarea
- El estado cambia a COMPLETADA

### 4. Ver Tareas Pendientes

- Haz clic en la pestaña "Pendientes"
- Solo se muestran tareas sin completar

### 5. Eliminar una Tarea

- Haz clic en "Eliminar"
- Confirma la eliminación
- La tarea desaparece de la lista

---

## Scripts Disponibles

### Backend

```bash
npm run dev       # Ejecutar en modo desarrollo
npm run build     # Compilar TypeScript
npm start         # Ejecutar compilado
```

### Frontend

```bash
npm start         # Ejecutar desarrollo
npm run build     # Compilar para producción
npm test          # Ejecutar tests
npm run watch     # Compilar en observación
```

---

## Solución de Problemas

### Puerto 3000 ya está en uso

```bash
# Windows - Encontrar proceso en puerto 3000
netstat -ano | findstr :3000

# Matar el proceso
taskkill /PID <PID> /F

# O cambiar el puerto en backend/src/index.ts:
const PORT = 3001;  # Cambiar de 3000
```

### Puerto 4200 ya está en uso

```bash
# Ejecutar Angular en otro puerto
ng serve --port 4201
```

### "Cannot find module..."

```bash
# Eliminar node_modules y reinstalar
rm -rf node_modules     # Mac/Linux
rmdir /s node_modules   # Windows

npm install
```

### Error de CORS

```
Access to XMLHttpRequest from origin blocked
```

**Solución:** El backend ya tiene CORS habilitado en `src/index.ts`

Si sigue fallando, verifica que:
1. Backend corre en `http://localhost:3000`
2. Frontend corre en `http://localhost:4200`

### "npm: command not found"

Node.js no está instalado o no está en PATH.

```bash
# Descargar e instalar desde: https://nodejs.org/
# Reinicia tu terminal después
```

---

## Arquitectura en Ejecución

```
CLIENTE (Navegador)
    ↓ HTTP
    ├─→ Backend (Node.js/Express) :3000
    │   ├─→ Controlador
    │   ├─→ Casos de Uso
    │   ├─→ Dominio
    │   └─→ Repositorio (En Memoria)
    │
    └─→ Frontend (Angular) :4200
        ├─→ Componentes
        ├─→ Servicio HTTP
        └─→ Modelos
```

---

## Archivos Importantes

### Backend

- `backend/src/index.ts` - Punto de entrada
- `backend/src/domain/` - Lógica de negocio
- `backend/src/application/` - Casos de uso
- `backend/src/infrastructure/` - Adaptadores

### Frontend

- `frontend/src/main.ts` - Bootstrap
- `frontend/src/app/app.component.ts` - Componente raíz
- `frontend/src/app/services/task.service.ts` - Cliente HTTP
- `frontend/src/app/components/` - Componentes UI

---

## Verificar la Arquitectura

### Backend

```bash
cd backend

# Compilar (verifica que no hay errores)
npm run build

# Debería ver:
# Successfully compiled with TypeScript
```

### Frontend

```bash
cd frontend

# Compilar
npm run build

# Debería ver:
# Compiled successfully
```

---

## Próximos Pasos

1. **Entender la arquitectura:**
   - Estudia `DIAGRAMA.md`

2. **Probar endpoints:**
   - Prueba con curl o Postman

3. **Explorar el código:**
   - Comienza en `backend/src/domain/`
   - Luego `application/use-cases/`
   - Finalmente `infrastructure/adapters/`

4. **Experimentar:**
   - Cambia validaciones en domain
   - Agrega nuevos casos de uso
   - Crea un nuevo componente en Angular

---

## Estructura del Aprendizaje

```
SEMANA 1: Entender la Arquitectura
  └─ Estudiar DIAGRAMA.md

SEMANA 2: Explorar el Código
  ├─ Domain (task.entity.ts)
  ├─ Application (use-cases/)
  └─ Infrastructure (adapters/)

SEMANA 3: Modificar y Extender
  ├─ Agregar nueva validación
  ├─ Crear nuevo caso de uso
  └─ Extender frontend

SEMANA 4: Ampliar Funcionalidades
  ├─ Agregar persistencia en BD
  ├─ Agregar autenticación
  └─ Mejorar UI
```

---

## Checklist Final

Antes de dar por terminado el proyecto:

- [ ] Backend se inicia sin errores
- [ ] Frontend se inicia sin errores
- [ ] Puedo crear una tarea
- [ ] Puedo ver todas las tareas
- [ ] Puedo marcar como completada
- [ ] Puedo ver solo pendientes
- [ ] Puedo eliminar una tarea
- [ ] CORS funciona (sin errores en console)
- [ ] He entendido el flujo de ejecución

---

## Contacto y Soporte

Si encuentras problemas:

1. **Verifica los puertos:**
   - Backend: 3000
   - Frontend: 4200

2. **Revisa la consola:**
   - Terminal backend: ¿Hay errores?
   - Browser console: F12 → Console

3. **Reinstala dependencias:**
   - `npm install` en ambas carpetas

4. **Reinicia todo:**
   - Cierra ambas terminales
   - Ejecuta nuevamente

---

**Guía de Ejecución:** Remember Me - 2024

¡Listo para comenzar!

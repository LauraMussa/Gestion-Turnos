# Resumen del Backend - Sistema de Gestión de Turnos

## Arquitectura General

El backend está construido con **NestJS** y utiliza:

- **TypeORM** para la gestión de base de datos
- **JWT** para autenticación
- **bcrypt** para hash de contraseñas
- Validación de datos con **class-validator**
- Puerto por defecto: **3001**

### Estructura de Módulos

- `auth` - Autenticación y registro
- `users` - Gestión de usuarios
- `appointments` - Gestión de turnos/citas
- `artists` - Gestión de artistas/tatuadores
- `services` - Gestión de servicios
- `working-hours` - Horarios de trabajo
- `admin` - Rutas administrativas

---

## 🔐 AUTENTICACIÓN (`/auth`)

### 1. POST `/auth/register` - Registro de usuario

**Autenticación:** No requiere

**Body esperado:**

```json
{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "Password123!",
  "repeatPassword": "Password123!",
  "dateOfBirth": "1990-01-15" // Opcional
}
```

**Validaciones:**

- `name`: String, requerido
- `email`: Email válido, requerido
- `password`:
  - Mínimo 6 caracteres, máximo 20
  - Al menos una mayúscula y una minúscula
  - Al menos un número
  - Al menos un carácter especial (@$!%\*?&-.)
- `repeatPassword`: Debe coincidir con `password`
- `dateOfBirth`: String de fecha, opcional

**Respuesta exitosa (200):**

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid-del-usuario",
    "email": "juan@example.com",
    "name": "Juan Pérez",
    "role": "USER",
    "dateOfBirth": "1990-01-15"
  }
}
```

**Errores posibles:**

- `401 Unauthorized`: "Email ya registrado"
- `400 Bad Request`: Errores de validación

---

### 2. POST `/auth/login` - Inicio de sesión

**Autenticación:** No requiere

**Body esperado:**

```json
{
  "email": "juan@example.com",
  "password": "Password123!"
}
```

**Validaciones:**

- `email`: Email válido
- `password`: String, mínimo 6 caracteres

**Respuesta exitosa (200):**

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid-del-usuario",
    "email": "juan@example.com",
    "name": "Juan Pérez",
    "role": "USER",
    "dateOfBirth": "1990-01-15"
  }
}
```

**Errores posibles:**

- `401 Unauthorized`: "Credenciales inválidas"

---

## 👤 USUARIOS (`/users`)

**Todas las rutas requieren autenticación JWT** (`JwtAuthGuard`)

### 3. GET `/users/my-appointments` - Mis turnos

**Autenticación:** JWT requerido

**Headers:**

```
Authorization: Bearer {access_token}
```

**Respuesta exitosa (200):**

```json
{
  "id": "uuid-del-usuario",
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "appointments": [
    {
      "id": 1,
      "date": "2024-01-15T00:00:00.000Z",
      "time": "15:00",
      "status": "Activo",
      "description": "Tatuaje de dragón",
      "pictures": ["url1", "url2"],
      "phone": "+5491123456789",
      "serviceId": 1,
      "artistId": 2
    }
  ]
}
```

---

### 4. GET `/users/:userId` - Obtener usuario por ID

**Autenticación:** JWT requerido

**Validación:** Solo puedes ver tu propio perfil (el `userId` debe coincidir con el del token)

**Parámetros:**

- `userId`: UUID del usuario

**Respuesta exitosa (200):**

```json
{
  "user": {
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "role": "USER",
    "appointments": []
  }
}
```

**Errores posibles:**

- `401 Unauthorized`: "No tienes permisos para ver datos de usuario"
- `404 Not Found`: "Usuario #uuid no encontrado"

---

### 5. GET `/users/with-appointments` - Usuarios con turnos

**Autenticación:** JWT requerido

**Respuesta exitosa (200):**

```json
[
  {
    "id": "uuid-1",
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "appointments": [
      {
        "id": 1,
        "date": "2024-01-15T00:00:00.000Z",
        "time": "15:00",
        "status": "Activo"
      }
    ]
  }
]
```

**Nota:** Solo devuelve usuarios que tienen al menos un turno.

---

### 6. PUT `/users/update-info/:userId` - Actualizar información de usuario

**Autenticación:** JWT requerido

**Validación:** Solo puedes actualizar tu propio perfil

**Parámetros:**

- `userId`: UUID del usuario

**Body esperado:**

```json
{
  "email": "nuevoemail@example.com",
  "name": "Juan Carlos Pérez",
  "dateOfBirth": "1990-01-15",
  "password": "NuevaPassword123!"
}
```

**Validaciones:** Mismas que en registro para `password`

**Respuesta exitosa (200):**

```json
{
  "id": "uuid-del-usuario",
  "email": "nuevoemail@example.com",
  "name": "Juan Carlos Pérez",
  "role": "USER",
  "dateOfBirth": "1990-01-15",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-15T00:00:00.000Z"
}
```

**Nota:** La contraseña se devuelve hasheada (no se incluye en la respuesta).

**Errores posibles:**

- `401 Unauthorized`: "No tienes permisos para editar datos de usuario"
- `404 Not Found`: "Usuario #uuid no encontrado"

---

## 📅 TURNOS (`/appointments`)

**Todas las rutas requieren autenticación JWT** (`JwtAuthGuard`)

### 7. POST `/appointments/create-app` - Crear turno

**Autenticación:** JWT requerido

**Body esperado:**

```json
{
  "date": "2024-01-15",
  "time": "15:00",
  "artistId": 2,
  "serviceId": 1,
  "phone": "+5491123456789",
  "description": "Tatuaje de dragón en el brazo", // Opcional
  "pictures": ["url1", "url2"] // Opcional, array de strings
}
```

**Validaciones:**

- `date`: String de fecha válida (ISO format), requerido
- `time`: String, requerido (formato "HH:mm")
- `artistId`: Número, mínimo 1, requerido
- `serviceId`: Número, mínimo 1, requerido
- `phone`: Teléfono argentino válido (ej: +5491123456789), requerido
- `description`: String, opcional
- `pictures`: Array de strings, opcional

**Respuesta exitosa (200):**

```json
{
  "id": 1,
  "date": "2024-01-15T00:00:00.000Z",
  "time": "15:00",
  "status": "Activo",
  "description": "Tatuaje de dragón en el brazo",
  "pictures": ["url1", "url2"],
  "phone": "+5491123456789",
  "userId": "uuid-del-usuario",
  "serviceId": 1,
  "artistId": 2
}
```

**Errores posibles:**

- `400 Bad Request`:
  - "Servicio ID X no existe"
  - "Artista ID X no existe o está inactivo"
  - "Artista {nombre} ocupado {hora}hs. Próximo disponible: {hora+1}:00hs"
  - Errores de validación

**Nota:** El `userId` se obtiene automáticamente del token JWT.

---

### 8. GET `/appointments/available/:date/:artistId` - Horarios disponibles

**Autenticación:** JWT requerido

**Parámetros:**

- `date`: String de fecha (ej: "2024-01-15")
- `artistId`: Número (ID del artista)

**Respuesta exitosa (200):**

```json
{
  "date": "2024-01-15",
  "artistId": 2,
  "allTimes": [
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00"
  ],
  "occupiedTimes": ["15:00", "16:00"],
  "availableTimes": [
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00"
  ]
}
```

---

### 9. GET `/appointments/:appId` - Obtener turno por ID

**Autenticación:** JWT requerido

**Parámetros:**

- `appId`: ID del turno

**Estado actual:** Implementación pendiente (devuelve string de prueba)

**Respuesta esperada:**

```json
{
  "id": 1,
  "date": "2024-01-15T00:00:00.000Z",
  "time": "15:00",
  "status": "Activo",
  "description": "Tatuaje de dragón",
  "pictures": ["url1"],
  "phone": "+5491123456789",
  "userId": "uuid-del-usuario",
  "serviceId": 1,
  "artistId": 2,
  "user": { ... },
  "service": { ... },
  "artist": { ... }
}
```

---

### 10. GET `/appointments/users/:userId` - Turnos por usuario

**Autenticación:** JWT requerido

**Parámetros:**

- `userId`: UUID del usuario

**Estado actual:** Implementación pendiente (devuelve string de prueba)

**Respuesta esperada:**

```json
[
  {
    "id": 1,
    "date": "2024-01-15T00:00:00.000Z",
    "time": "15:00",
    "status": "Activo",
    "serviceId": 1,
    "artistId": 2
  }
]
```

---

### 11. GET `/appointments/:appId?filters` - Turnos filtrados

**Autenticación:** JWT requerido

**Parámetros:**

- `appId`: ID del turno
- Query params: `status`, `date`, `service`

**Query params ejemplo:**

```
/appointments/1?status=Activo&date=2024-01-15&service=Tatuaje
```

**Estado actual:** Implementación pendiente (devuelve string de prueba)

---

### 12. PUT `/appointments/update-app` - Actualizar turno

**Autenticación:** JWT requerido

**Body esperado:**

```json
{
  "status": "Activo", // Opcional, enum: "Activo" | "Cancelado"
  "date": "2024-01-20", // Opcional, string de fecha
  "service": "Tatuaje" // Opcional, string
}
```

**Estado actual:** Implementación pendiente (devuelve string de prueba)

---

### 13. DELETE `/appointments/delete-app` - Eliminar turno

**Autenticación:** JWT requerido

**Estado actual:** Implementación pendiente (devuelve string de prueba)

**Nota:** Falta implementar el parámetro del ID del turno a eliminar.

---

## 🎨 ARTISTAS (`/artists`)

### 14. GET `/artists` - Listar todos los artistas

**Autenticación:** No requiere

**Respuesta exitosa (200):**

```json
[
  {
    "id": 1,
    "name": "María González",
    "specialty": "Realismo",
    "isActive": true
  },
  {
    "id": 2,
    "name": "Carlos Rodríguez",
    "specialty": "Minimalista",
    "isActive": true
  }
]
```

---

## 🛠️ SERVICIOS (`/services`)

### 15. GET `/services` - Listar todos los servicios

**Autenticación:** No requiere

**Respuesta exitosa (200):**

```json
[
  {
    "id": 1,
    "name": "Tatuaje",
    "description": "Tatuaje personalizado",
    "duration": 120,
    "price": 5000
  },
  {
    "id": 2,
    "name": "Retoque",
    "description": "Retoque de tatuaje existente",
    "duration": 60,
    "price": 2000
  }
]
```

---

### 16. GET `/services/:id` - Obtener servicio por ID

**Autenticación:** No requiere

**Parámetros:**

- `id`: ID del servicio (número)

**Respuesta exitosa (200):**

```json
{
  "id": 1,
  "name": "Tatuaje",
  "description": "Tatuaje personalizado",
  "duration": 120,
  "price": 5000
}
```

---

## ⏰ HORARIOS DE TRABAJO (`/working-hours`)

### 17. GET `/working-hours/artist/:artistId` - Horarios de un artista

**Autenticación:** No requiere

**Parámetros:**

- `artistId`: ID del artista (string)

**Respuesta exitosa (200):**

```json
[
  {
    "id": 1,
    "artistId": 2,
    "dayOfWeek": 1, // 1=Lunes, 7=Domingo
    "startTime": "08:00",
    "endTime": "18:00",
    "isActive": true
  }
]
```

---

## 🔧 RUTAS ADMINISTRATIVAS (`/admin/*`)

**Todas las rutas requieren autenticación JWT + rol ADMIN** (`JwtAuthGuard` + `AdminGuard`)

### 18. GET `/admin/users` - Listar todos los usuarios (Admin)

**Autenticación:** JWT + Admin

**Respuesta exitosa (200):**

```json
[
  {
    "id": "uuid-1",
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "role": "USER",
    "dateOfBirth": "1990-01-15"
  }
]
```

---

### 19. GET `/admin/users/with-appointments` - Usuarios con turnos (Admin)

**Autenticación:** JWT + Admin

**Respuesta exitosa (200):**

```json
[
  {
    "id": "uuid-1",
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "appointments": [
      {
        "id": 1,
        "date": "2024-01-15T00:00:00.000Z",
        "time": "15:00",
        "status": "Activo"
      }
    ]
  }
]
```

---

### 20. GET `/admin/appointments` - Listar todos los turnos (Admin)

**Autenticación:** JWT + Admin

**Respuesta exitosa (200):**

```json
[
  {
    "id": 1,
    "date": "2024-01-15T00:00:00.000Z",
    "time": "15:00",
    "status": "Activo",
    "userId": "uuid-del-usuario",
    "serviceId": 1,
    "artistId": 2
  }
]
```

---

### 21. POST `/admin/artists/add-artist` - Crear artista (Admin)

**Autenticación:** JWT + Admin

**Body esperado:**

```json
{
  "name": "Nuevo Artista",
  "specialty": "Realismo"
}
```

**Validaciones:**

- `name`: String, requerido, único
- `specialty`: String, requerido

**Respuesta exitosa (200):**

```json
{
  "id": 3,
  "name": "Nuevo Artista",
  "specialty": "Realismo",
  "isActive": true
}
```

---

### 22. GET `/admin/artists/with-appointments` - Artistas con turnos (Admin)

**Autenticación:** JWT + Admin

**Respuesta exitosa (200):**

```json
[
  {
    "id": 1,
    "name": "María González",
    "specialty": "Realismo",
    "isActive": true,
    "appointments": [
      {
        "id": 1,
        "date": "2024-01-15T00:00:00.000Z",
        "time": "15:00",
        "status": "Activo"
      }
    ]
  }
]
```

---

### 23. DELETE `/admin/artists/:id` - Eliminar artista (Admin)

**Autenticación:** JWT + Admin

**Parámetros:**

- `id`: ID del artista (número)

**Respuesta exitosa (200):**

```json
{
  "message": "Artista eliminado correctamente"
}
```

**Nota:** Usa soft delete (marca `deletedAt`).

---

### 24. POST `/admin/services/create-service` - Crear servicio (Admin)

**Autenticación:** JWT + Admin

**Body esperado:**

```json
{
  "name": "Nuevo Servicio",
  "description": "Descripción del servicio",
  "duration": 120, // minutos
  "price": 5000
}
```

**Respuesta exitosa (200):**

```json
{
  "id": 3,
  "name": "Nuevo Servicio",
  "description": "Descripción del servicio",
  "duration": 120,
  "price": 5000
}
```

---

### 25. POST `/admin/working-hours` - Crear horario de trabajo (Admin)

**Autenticación:** JWT + Admin

**Body esperado:**

```json
{
  "artistId": 2,
  "dayOfWeek": 1, // 1=Lunes, 7=Domingo
  "startTime": "08:00",
  "endTime": "18:00",
  "isActive": true
}
```

**Respuesta exitosa (200):**

```json
{
  "id": 1,
  "artistId": 2,
  "dayOfWeek": 1,
  "startTime": "08:00",
  "endTime": "18:00",
  "isActive": true
}
```

---

### 26. GET `/admin/working-hours` - Listar todos los horarios (Admin)

**Autenticación:** JWT + Admin

**Respuesta exitosa (200):**

```json
[
  {
    "id": 1,
    "artistId": 2,
    "dayOfWeek": 1,
    "startTime": "08:00",
    "endTime": "18:00",
    "isActive": true
  }
]
```

---

### 27. DELETE `/admin/working-hours/:id` - Eliminar horario (Admin)

**Autenticación:** JWT + Admin

**Parámetros:**

- `id`: ID del horario (número)

**Respuesta exitosa (200):**

```json
{
  "message": "Horario eliminado correctamente"
}
```

---

## 📝 Notas Importantes

### Autenticación

- Las rutas protegidas requieren el header: `Authorization: Bearer {access_token}`
- El token JWT contiene: `sub` (userId), `email`, `role`
- Los usuarios tienen roles: `USER` o `ADMIN`

### Estados de Turnos

- `Activo`: Turno confirmado y activo
- `Cancelado`: Turno cancelado

### Validaciones Globales

El backend usa `ValidationPipe` con:

- `whitelist: true` - Elimina propiedades no definidas en el DTO
- `forbidNonWhitelisted: true` - Rechaza propiedades no permitidas
- `transform: true` - Transforma automáticamente tipos

### CORS

El backend tiene CORS habilitado para permitir peticiones desde el frontend.

### Implementaciones Pendientes

Algunos endpoints de appointments devuelven strings de prueba:

- `GET /appointments/:appId`
- `GET /appointments/users/:userId`
- `GET /appointments/:appId?filters`
- `PUT /appointments/update-app`
- `DELETE /appointments/delete-app`

---

## 🔄 Flujo Típico de Uso

1. **Registro/Login** → Obtener `access_token`
2. **Obtener servicios disponibles** → `GET /services`
3. **Obtener artistas disponibles** → `GET /artists`
4. **Ver horarios disponibles** → `GET /appointments/available/:date/:artistId`
5. **Crear turno** → `POST /appointments/create-app` (con token)
6. **Ver mis turnos** → `GET /users/my-appointments` (con token)

# 📒 Notas App — CRUD Full Stack

Aplicación web Full Stack para la gestión de notas personales. Permite crear, leer, actualizar, eliminar y buscar notas en tiempo real.

**Autor:** Pereyra Roman, Ramiro

---

## 🛠️ Tecnologías

| Capa              | Stack                     |
| ----------------- | ------------------------- |
| **Frontend**      | React + Vite + JavaScript |
| **Backend**       | Express + TypeScript      |
| **Base de Datos** | MongoDB (Mongoose)        |

---

## 📁 Estructura del Proyecto

```
tp-react-native/
├── backend/
│   └── src/
│       ├── config/         # Conexión a MongoDB
│       ├── controllers/    # Lógica de los endpoints
│       ├── models/         # Esquema de Mongoose (Nota)
│       ├── routes/         # Definición de rutas
│       └── app.ts          # Punto de entrada del servidor
├── frontend/
│   └── src/
│       ├── components/     # NotaForm, NotaList, NotaItem, FiltroNotas
│       ├── context/        # Context API y Provider global
│       ├── reducers/       # Reducer para altas, ediciones y bajas
│       ├── services/       # Consumo de la API (fetch + async/await)
│       ├── App.jsx         # Componente principal
│       └── main.jsx        # Punto de entrada de React
└── README.md
```

---

## 🚀 Instalación

### Requisitos previos

- [Node.js](https://nodejs.org/) (v18 o superior)
- [MongoDB](https://www.mongodb.com/) (local o Atlas)

### 1. Clonar el repositorio

```bash
git clone https://github.com/ramirorn/tp2-react-native.git
cd tp2-react-native
```

### 2. Configurar el Backend

```bash
cd backend
npm install
```

Crear un archivo `.env` en la carpeta `backend/` con el siguiente contenido:

```env
MONGODB_URI=tu_cadena_de_conexion_a_mongodb
```

Iniciar el servidor:

```bash
npm run build
npm run dev
```

El backend estará disponible en `http://localhost:3000`.

### 3. Configurar el Frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend estará disponible en `http://localhost:5173`.

---

## 📡 Operaciones CRUD — API REST

Base URL: `http://localhost:3000/api/notas`

### Obtener todas las notas

```
GET /api/notas
```

**Respuesta exitosa (200):**

```json
[
  {
    "_id": "663f...",
    "titulo": "Mi primera nota",
    "contenido": "Contenido de ejemplo",
    "createdAt": "2026-04-11T...",
    "updatedAt": "2026-04-11T..."
  }
]
```

---

### Obtener una nota por ID

```
GET /api/notas/:id
```

**Respuesta exitosa (200):**

```json
{
  "_id": "663f...",
  "titulo": "Mi primera nota",
  "contenido": "Contenido de ejemplo",
  "createdAt": "2026-04-11T...",
  "updatedAt": "2026-04-11T..."
}
```

**Error (404):**

```json
{ "mensaje": "Nota no encontrada" }
```

---

### Crear una nota

```
POST /api/notas
Content-Type: application/json
```

**Body:**

```json
{
  "titulo": "Nueva nota",
  "contenido": "Descripción de la nota"
}
```

**Respuesta exitosa (201):** Retorna la nota creada.

**Error (400):** Si faltan campos obligatorios:

```json
{ "mensaje": "Faltan campos obligatorios" }
```

---

### Actualizar una nota

```
PUT /api/notas/:id
Content-Type: application/json
```

**Body:**

```json
{
  "titulo": "Título actualizado",
  "contenido": "Contenido actualizado"
}
```

**Respuesta exitosa (200):** Retorna la nota actualizada.

**Error (400):** Si faltan campos obligatorios.  
**Error (404):** Si la nota no existe.

---

### Eliminar una nota

```
DELETE /api/notas/:id
```

**Respuesta exitosa (200):**

```json
{ "mensaje": "Nota eliminada" }
```

**Error (404):** Si la nota no existe:

```json
{ "mensaje": "Nota no encontrada" }
```

---

## ✅ Funcionalidades del Frontend

- Visualización de todas las notas
- Creación de notas con validación de campos
- Edición de notas existentes
- Eliminación de notas
- Búsqueda/filtrado en tiempo real por título o contenido
- Estados de carga y manejo de errores
- Estado global centralizado con Context API + useReducer

---

## 🧠 Estado Global

La información principal de la app vive en `frontend/src/context/NotaContext.jsx` y se actualiza con `useReducer` mediante `frontend/src/reducers/notaReducer.js`.

### Qué centraliza

- Lista de notas
- Estado de carga
- Mensajes de error
- Nota en edición
- Búsqueda global del listado

### Acciones del reducer

- `SET_NOTAS`
- `SET_LOADING`
- `SET_ERROR`
- `ADD_NOTA`
- `UPDATE_NOTA`
- `DELETE_NOTA`
- `SET_NOTA_EDITAR`
- `CAMBIAR_BUSQUEDA`

### Flujo

1. `NotaProvider` carga las notas al iniciar la aplicación.
2. `NotaForm` usa el contexto para crear o editar notas.
3. `NotaList` y `NotaItem` usan el contexto para editar o eliminar.
4. `FiltroNotas` actualiza la búsqueda global sin prop drilling.

---

## 🪝 Hooks usados

- `useContext` para consumir el estado global.
- `useReducer` para administrar las acciones del CRUD.
- `useEffect` para la carga inicial de datos.
- `useState` para el formulario de creación/edición.

**Flujo completo:**

1. El componente `App` se monta → `useEffect` se dispara.
2. Se llama a `cargarNotas()` que establece `cargando = true`.
3. Se hace `fetch` a `GET /api/notas`.
4. Se reciben los datos y se guardan en el estado `notas` con `setNotas(data)`.
5. Se establece `cargando = false` → la interfaz muestra la lista de notas.
6. Si ocurre un error, se captura y se guarda en el estado `error` para mostrarlo al usuario.

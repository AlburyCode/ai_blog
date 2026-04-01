# AI Blog

Aplicación de blog fullstack desarrollada en el seno de la **sesión de desarrollo Fullstack JS con [Albury Code](https://alburycode.com)**, utilizando **GitHub Copilot** con el modelo **Claude Sonnet 4.6** en modo **planificación y agente**.

---

## Descripción

AI Blog es una plataforma de blogging completa con panel de administración, autenticación JWT, gestión de posts, categorías y comentarios. El proyecto demuestra el flujo de trabajo moderno de desarrollo asistido por IA, donde GitHub Copilot actúa como agente de planificación y ejecución a lo largo de todo el ciclo de vida del desarrollo.

---

## Stack Tecnológico

### Backend
- **Runtime:** Node.js
- **Framework:** Express 5
- **Lenguaje:** TypeScript
- **Base de datos:** PostgreSQL
- **ORM:** Sequelize 6
- **Autenticación:** JSON Web Tokens (JWT)
- **Cifrado:** bcryptjs
- **Dev server:** ts-node-dev

### Frontend
- **Framework:** React 19
- **Lenguaje:** TypeScript
- **Build tool:** Vite
- **Routing:** React Router DOM v7
- **HTTP client:** Axios
- **Estilos:** Tailwind CSS

---

## Estructura del Proyecto

```
ai-blog/
├── backend/
│   └── src/
│       ├── index.ts            # Punto de entrada del servidor
│       ├── database.ts         # Configuración de la conexión a PostgreSQL
│       ├── middleware/
│       │   └── auth.ts         # Middleware de autenticación JWT
│       ├── models/
│       │   ├── User.ts
│       │   ├── Post.ts
│       │   ├── Category.ts
│       │   ├── Comment.ts
│       │   └── index.ts
│       └── routes/
│           ├── auth.ts
│           ├── posts.ts
│           ├── categories.ts
│           └── comments.ts
└── frontend/
    └── src/
        ├── App.tsx             # Configuración de rutas
        ├── api/
        │   └── client.ts       # Cliente Axios
        ├── components/
        │   ├── Layout.tsx
        │   ├── AdminLayout.tsx
        │   └── PrivateRoute.tsx
        └── pages/
            ├── Home.tsx
            ├── Login.tsx
            ├── PostDetail.tsx
            └── admin/
                ├── Posts.tsx
                ├── Categories.tsx
                └── Comments.tsx
```

---

## API Endpoints

| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| POST | `/api/auth/...` | Registro e inicio de sesión | No |
| GET | `/api/posts` | Listar posts publicados | No |
| GET | `/api/posts/:slug` | Obtener post por slug | No |
| POST | `/api/posts` | Crear post | Sí |
| PUT | `/api/posts/:id` | Actualizar post | Sí |
| DELETE | `/api/posts/:id` | Eliminar post | Sí |
| GET | `/api/categories` | Listar categorías | No |
| POST | `/api/categories` | Crear categoría | Sí |
| GET | `/api/comments` | Listar comentarios | Sí |
| DELETE | `/api/comments/:id` | Eliminar comentario | Sí |

---

## Instalación y Ejecución

### Requisitos previos
- Node.js 18+
- PostgreSQL 14+

### Variables de entorno

Crea un archivo `.env` en la carpeta `backend/`:

```env
PORT=3001
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ai_blog
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
JWT_SECRET=tu_secreto_jwt
```

### Backend

```bash
cd backend
npm install
npm run dev
```

El servidor arrancará en `http://localhost:3001`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

---

## Funcionalidades

### Vista pública
- Listado de posts publicados
- Vista de detalle de post con comentarios

### Panel de administración (`/admin`)
- Gestión de posts (crear, editar, publicar, eliminar)
- Gestión de categorías
- Moderación de comentarios
- Acceso protegido mediante autenticación JWT

---

## Desarrollo asistido por IA

Este proyecto fue construido íntegramente con la asistencia de **GitHub Copilot** operando en modo **planificación y agente**, utilizando el modelo **Claude Sonnet 4.6**. El flujo de trabajo incluyó:

- **Modo planificación:** diseño de la arquitectura, definición de modelos de datos, planificación de endpoints y estructura de carpetas.
- **Modo agente:** generación y edición autónoma de ficheros, resolución de dependencias, implementación de middleware y componentes React.

Sesión impartida por **Albury Code** como parte de su programa de formación en desarrollo Fullstack JavaScript.

---

## Licencia

ISC

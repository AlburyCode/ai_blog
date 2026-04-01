# Prompts — AI Blog con GitHub Copilot

---

## 1. Scaffold del backend (Node/Express/TypeScript)

```
Crea un proyecto Node.js con Express en TypeScript. Incluye las
dependencias: express, sequelize, pg, pg-hstore, jsonwebtoken, bcryptjs,
cors, dotenv y sus @types correspondientes. Configura tsconfig.json
con rootDir src y outDir dist. Añade script dev con ts-node-dev y start
con node dist/index.js. Crea src/index.ts con el servidor en el puerto
3001 con cors y express.json().
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

---

## 2. Conexión Sequelize a PostgreSQL (`src/database.ts`)

```
Crea src/database.ts con la configuración de Sequelize para PostgreSQL.
Los datos vienen de variables de entorno: DB_HOST, DB_PORT, DB_NAME,
DB_USER, DB_PASSWORD. Llama a sequelize.sync() al arrancar.
Crea también un .env.example con esas variables.
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

---

## 3. Modelos Sequelize (`src/models/`)

```
Crea los modelos Sequelize en TypeScript en src/models/ para un blog:
- User: id (PK autoincrement), email (unique), password, createdAt
- Category: id, name, slug (unique), createdAt
- Post: id, title, slug (unique), content, excerpt, published (boolean,
  default false), categoryId (FK), userId (FK), createdAt, updatedAt
- Comment: id, postId (FK), authorName, authorEmail, content, createdAt
Añade las asociaciones: Post.belongsTo(Category), Post.belongsTo(User),
Comment.belongsTo(Post), Post.hasMany(Comment).
Exporta todo desde src/models/index.ts.
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

---

## 4. Rutas de autenticación (`src/routes/auth.ts`)

```
Crea src/routes/auth.ts con Express Router:
- POST /register: hashea la contraseña con bcryptjs (salt 10),
  guarda el User, devuelve { message: 'Usuario creado' }
- POST /login: busca por email, compara con bcrypt.compare, si ok
  devuelve JWT firmado con JWT_SECRET del .env, válido 24h,
  payload { id, email }. Si falla, devuelve 401.
Registra el router en src/index.ts con prefijo /api/auth.
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

---

## 5. Middleware JWT (`src/middleware/auth.ts`)

```
Crea src/middleware/auth.ts: middleware Express que lee el header
Authorization (formato "Bearer TOKEN"), verifica el JWT con JWT_SECRET.
Si es válido añade req.user = payload y llama a next().
Si falla devuelve 401 { error: 'No autorizado' }.
Extiende el tipo Request de Express para incluir el campo user.
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

---

## 6. Rutas CRUD de posts (`src/routes/posts.ts`)

```
Crea src/routes/posts.ts con Express Router:
- GET /: lista posts con published=true, incluye Category y User,
  orden createdAt DESC
- GET /admin/all (auth middleware): lista TODOS los posts
  incluidos borradores
- GET /:slug: busca por slug, incluye Category, User y Comments
  ordenados por createdAt ASC
- POST / (auth): crea post con title, content, excerpt, categoryId,
  published. Genera slug desde el title (minúsculas, espacios a guiones).
  userId desde req.user.id
- PUT /:id (auth): actualiza el post
- DELETE /:id (auth): elimina el post
- POST /:postId/comments (público): crea comentario con
  authorName, authorEmail, content
Registra en src/index.ts con prefijo /api/posts.
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

---

## 7. Rutas de categorías y comentarios

```
Crea src/routes/categories.ts:
- GET /: lista todas las categorías
- POST / (auth): crea categoría, genera slug desde el name
- DELETE /:id (auth): elimina categoría

Crea src/routes/comments.ts:
- GET / (auth): lista todos los comentarios con título del Post
  asociado, orden createdAt DESC
Registra ambos en src/index.ts.
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

---

## 8. Setup del frontend (Tailwind + proxy + Axios)

```
Crea un nuevo proyecto React con Vite y TypeScript en la ruta frontend. Instala y configura
Tailwind CSS v3 con PostCSS. Instala react-router-dom v6 y axios.
Configura el proxy en vite.config.ts para que /api apunte a
http://localhost:3001. Crea src/api/client.ts con una instancia de
axios con baseURL /api que lea el token de localStorage('token') y
lo añada al header Authorization en un interceptor de request.
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

---

## 9. Layout público (`src/components/Layout.tsx`)

```
Crea src/components/Layout.tsx: componente con Outlet de react-router-dom.
Header con el título "🤖 AI Blog" enlazado a /, link de navegación a
Inicio (/) y link a /login como "Admin". Footer con el año actual.
Usa Tailwind CSS con diseño limpio, header con sombra suave.
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

---

## 10. Página de inicio (`src/pages/Home.tsx`)

```
Crea src/pages/Home.tsx: al montar el componente llama a GET /api/posts
con axios y guarda los resultados en estado. Muestra una grid responsive
de cards (1 col móvil / 2 col tablet / 3 col desktop) con Tailwind.
Cada card tiene: badge con el nombre de la categoría, título del post
enlazado a /post/:slug, excerpt del post y fecha formateada en español.
Muestra un spinner mientras carga.
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

---

## 11. Detalle del post (`src/pages/PostDetail.tsx`)

```
Crea src/pages/PostDetail.tsx: lee el parámetro :slug de la URL con
useParams, llama a GET /api/posts/:slug al montar. Muestra el título,
badge de categoría, fecha y el contenido completo con
dangerouslySetInnerHTML. Lista los comentarios del post ordenados por
fecha. Añade un formulario debajo con authorName, authorEmail y content
que hace POST /api/posts/:postId/comments. Tras enviar con éxito,
limpia el formulario, muestra un mensaje de confirmación y recarga los
comentarios. Usa Tailwind CSS.
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

---

## 12. Página de login (`src/pages/Login.tsx`)

```
Crea src/pages/Login.tsx: formulario centrado en pantalla con email y
password. Al enviar llama a POST /api/auth/login con axios. Si la
respuesta contiene token, guárdalo en localStorage como 'token' y
redirige a /admin con useNavigate. Si falla, muestra el mensaje de error
de la respuesta. Usa Tailwind CSS con la pantalla centrada.
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

---

## 13. Ruta privada (`src/components/PrivateRoute.tsx`)

```
Crea src/components/PrivateRoute.tsx: componente que comprueba si existe
el item 'token' en localStorage. Si existe renderiza <Outlet /> (las
rutas hijas protegidas). Si no existe redirige a /login con <Navigate />.
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

---

## 14. Layout del panel admin (`src/components/AdminLayout.tsx`)

```
Crea src/components/AdminLayout.tsx: layout para el panel de
administración con un sidebar izquierdo que tiene: título "Panel Admin",
links de navegación a /admin (Posts), /admin/categories (Categorías) y
/admin/comments (Comentarios), y un botón "Cerrar sesión" que borra el
item 'token' de localStorage y redirige a /login con useNavigate.
El contenido principal con <Outlet /> ocupa el resto de la pantalla.
Usa Tailwind CSS con sidebar oscuro (bg-gray-800) y contenido blanco.
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

---

## 15. Admin — Gestión de posts (`src/pages/admin/Posts.tsx`)

```
Crea src/pages/admin/Posts.tsx:
- Al montar: carga todos los posts de GET /api/posts/admin/all y
  las categorías de GET /api/categories.
- Formulario para nuevo post: título, select de categoría, excerpt,
  textarea de contenido y checkbox de publicado.
- Al enviar el formulario hace POST /api/posts y recarga la lista.
- Tabla con todos los posts: título, categoría, estado (publicado/borrador)
  con badge de color, fecha y botón eliminar que hace DELETE /api/posts/:id.
- Usa Tailwind CSS.
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

---

## 16. Admin — Gestión de categorías (`src/pages/admin/Categories.tsx`)

```
Crea src/pages/admin/Categories.tsx: lista las categorías con tabla
(nombre, slug, botón eliminar) y formulario inline para crear nueva
categoría (solo campo nombre). Al crear o eliminar recarga la lista.
Usa Tailwind CSS.
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

---

## 17. Admin — Listado de comentarios (`src/pages/admin/Comments.tsx`)

```
Crea src/pages/admin/Comments.tsx: carga GET /api/comments y muestra
una tabla con todas las columnas: autor, email, post al que pertenece
(título), texto del comentario y fecha. Solo lectura, sin acciones.
Usa Tailwind CSS.
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

---

## 18. Configuración del router (`src/App.tsx`)

```
Configura React Router v6 en src/App.tsx con estas rutas:
- Rutas públicas envueltas en el componente Layout:
  - / → Home
  - /post/:slug → PostDetail
- /login → Login (sin Layout)
- Rutas privadas envueltas en PrivateRoute, con AdminLayout:
  - /admin (index) → AdminPosts
  - /admin/categories → AdminCategories
  - /admin/comments → AdminComments
Y muestra una explicación didáctica al final de cada implementación para poder revisar lo implementado y entender lo que se ha realizado.
```

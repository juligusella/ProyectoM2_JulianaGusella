# 📚 MiniBlog API

API REST desarrollada con **Node.js**, **Express** y **PostgreSQL** como Proyecto Integrador del Módulo 2.

La aplicación permite gestionar autores y publicaciones mediante operaciones CRUD, cuenta con documentación interactiva utilizando Swagger, tests automatizados y despliegue en Railway.

---

## ✨ Características

- CRUD completo de autores.
- CRUD completo de publicaciones.
- Endpoint para obtener publicaciones por autor.
- Base de datos PostgreSQL.
- Consultas SQL parametrizadas para prevenir SQL Injection.
- Arquitectura MVC con capa de servicios.
- Middleware global para manejo de errores.
- Documentación interactiva con Swagger.
- Tests automatizados con Vitest y Supertest.
- Variables de entorno mediante dotenv.
- Deploy realizado en Railway.

---

## 🚀 Tecnologías utilizadas

- Node.js
- Express
- PostgreSQL
- Railway
- Swagger UI
- Vitest
- Supertest
- dotenv

---

## 📂 Estructura del proyecto

```
MINIBLOG-API/
│
├── sql/
│ ├── seed.sql
│ └── setup.sql
│
├── src/
│ ├── config/
│ │ ├── db.js
│ │ └── initTestDb.js
│ ├── controllers/
│ │ ├── authors.controller.js
│ │ └── posts.controller.js
│ ├── middlewares/
│ │ └── errorHandler.js
│ ├── routes/
│ │ ├── authors.routes.js
│ │ └── posts.routes.js
│ ├── services/
│ │ ├── authors.service.js
│ │ └── posts.service.js
│ ├── app.js
│ └── server.js
│
├── tests/
│ ├── authors.test.js
│ └── posts.test.js
│
├── .env.example
├── .gitignore
├── openapi.yaml
├── package.json
├── package-lock.json
├── README.md
└── vitest.config.js
```

---

## 📋 Requisitos

Antes de ejecutar el proyecto es necesario tener instalado:

- Node.js
- PostgreSQL
- Git

---

## ⚙️ Instalación

Clonar el repositorio:

```bash
git clone https://github.com/juligusella/ProyectoM2_JulianaGusella.git
```

Entrar al proyecto:

```bash
cd ProyectoM2_JulianaGusella
```

Instalar dependencias:

```bash
npm install
```

---

## 🗄️ Configuración de la base de datos

Crear una base de datos PostgreSQL.

Luego ejecutar los scripts SQL ubicados en la carpeta **sql** en el siguiente orden:

1.

```sql
setup.sql
```

2.

```sql
seed.sql
```

---

## 🔐 Variables de entorno

Crear un archivo `.env` tomando como referencia `.env.example`.

Ejemplo:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=miniblog
DB_USER=postgres
DB_PASSWORD=tu_password
PORT=3000
```

---

## ▶️ Ejecutar el proyecto

Modo desarrollo:

```bash
npm run dev
```

Modo producción:

```bash
npm start
```

---

## 🧪 Ejecutar los tests

```bash
npm test
```

---

## 📖 Documentación de la API (Swagger)

Una vez iniciado el servidor, la documentación interactiva está disponible en:

### Local

```
http://localhost:3000/api-docs
```

### Producción

```
https://proyectom2julianagusella-production.up.railway.app/api-docs
```

---

## 🚂 Deploy en Railway

La aplicación fue desplegada utilizando Railway.

API desplegada:

```
https://proyectom2julianagusella-production.up.railway.app
```

Documentación Swagger:

```
https://proyectom2julianagusella-production.up.railway.app/api-docs
```

Para realizar el deploy se:

- Creó un proyecto en Railway.
- Se creó una base de datos PostgreSQL.
- Se configuraron las variables de entorno.
- Se conectó el repositorio de GitHub.
- Railway realizó el despliegue automáticamente.

---

## 📌 Endpoints principales

### Autores

| Método | Endpoint     | Descripción               |
|--------|--------------|---------------------------|
| GET    | /authors     | Obtener todos los autores |
| GET    | /authors/:id | Obtener un autor por ID   |
| POST   | /authors     | Crear un autor            |
| PUT    | /authors/:id | Actualizar un autor       |
| DELETE | /authors/:id | Eliminar un autor         |

### Publicaciones

| Método  | Endpoint                | Descripción                       |
|---------|-------------------------|-----------------------------------|
| GET     | /posts                  | Obtener todas las publicaciones   |
| GET     | /posts/:id              | Obtener una publicación           |
| GET     | /posts/author/:authorId | Obtener publicaciones de un autor |
| POST    | /posts                  | Crear una publicación             |
| PUT     | /posts/:id              | Actualizar una publicación        |
| DELETE  | /posts/:id              | Eliminar una publicación          |

---

## 🤖 Uso de Inteligencia Artificial

Durante el desarrollo del proyecto se utilizó ChatGPT como herramienta de apoyo para:

- Resolver dudas sobre Node.js, Express y PostgreSQL.
- Comprender conceptos y buenas prácticas.
- Depurar errores durante el desarrollo.
- Revisar la documentación.
- Mejorar la redacción del README.

Todo el código fue comprendido, adaptado y probado antes de incorporarlo al proyecto.

---

## 👩‍💻 Autora

**Juliana Gusella**

Proyecto Integrador - Módulo 2
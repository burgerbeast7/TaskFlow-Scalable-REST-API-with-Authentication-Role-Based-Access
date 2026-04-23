# 🚀 TaskFlow — Scalable REST API with Authentication & Role-Based Access

**Developed with ❤️ by Kunal Chauhan**

A production-ready, full-stack task management application built with **Node.js**, **Express**, **PostgreSQL** (Prisma ORM), **JWT authentication**, and a **React.js** (Vite) frontend. Features role-based access control (RBAC), CRUD operations, pagination, Swagger docs, and Docker deployment.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [API Documentation](#-api-documentation)
- [API Endpoints](#-api-endpoints)
- [Database Schema](#-database-schema)
- [Environment Variables](#-environment-variables)
- [Docker Deployment](#-docker-deployment)
- [Postman Collection](#-postman-collection)
- [Scalability Notes](#-scalability-notes)
- [License](#-license)

---

## ✨ Features

### Authentication & Security
- ✅ User registration & login with JWT tokens
- ✅ Password hashing with bcrypt (12 salt rounds)
- ✅ Token verification middleware
- ✅ Role-based access control (admin/user)
- ✅ Rate limiting (100 requests per 15 minutes)
- ✅ Helmet security headers
- ✅ CORS configuration
- ✅ Input validation with Joi
- ✅ Request body size limiting

### API
- ✅ RESTful design with API versioning (`/api/v1`)
- ✅ Full CRUD for Tasks module
- ✅ Pagination with configurable page sizes
- ✅ Search by title & filter by status
- ✅ Centralized error handling
- ✅ Consistent JSON response format
- ✅ Swagger/OpenAPI documentation

### Frontend
- ✅ Modern dark-theme dashboard UI
- ✅ Login & Register pages with validation
- ✅ Protected routes with auth guards
- ✅ Create, Edit, Delete tasks via modals
- ✅ Real-time search & status filtering
- ✅ Pagination navigation
- ✅ Task statistics dashboard
- ✅ Toast notifications (success/error)
- ✅ Responsive design

### DevOps
- ✅ Docker & Docker Compose ready
- ✅ PostgreSQL + Redis containers
- ✅ Multi-stage frontend build with Nginx
- ✅ Health check endpoints
- ✅ Graceful server shutdown

---

## 🛠 Tech Stack

| Layer        | Technology                        |
|-------------|-----------------------------------|
| Backend     | Node.js + Express.js              |
| Database    | PostgreSQL + Prisma ORM           |
| Auth        | JWT (jsonwebtoken) + bcrypt       |
| Validation  | Joi                               |
| API Docs    | Swagger (swagger-jsdoc + swagger-ui-express) |
| Frontend    | React 18 (Vite)                   |
| State       | Context API + Hooks               |
| Styling     | Vanilla CSS (custom design system)|
| HTTP Client | Axios                             |
| Containers  | Docker + Docker Compose           |
| Cache       | Redis (ready for integration)     |

---

## 📂 Project Structure

```
├── backend/
│   ├── prisma/
│   │   └── schema.prisma           # Database schema
│   ├── src/
│   │   ├── config/
│   │   │   ├── index.js            # Environment config
│   │   │   ├── database.js         # Prisma client singleton
│   │   │   └── swagger.js          # Swagger/OpenAPI config
│   │   ├── controllers/
│   │   │   ├── auth.controller.js  # Auth request handlers
│   │   │   └── task.controller.js  # Task request handlers
│   │   ├── middleware/
│   │   │   ├── auth.js             # JWT verification
│   │   │   ├── authorize.js        # Role-based authorization
│   │   │   ├── validate.js         # Joi validation
│   │   │   └── errorHandler.js     # Global error handler
│   │   ├── routes/
│   │   │   ├── index.js            # Route aggregator
│   │   │   ├── auth.routes.js      # Auth endpoints
│   │   │   └── task.routes.js      # Task endpoints
│   │   ├── services/
│   │   │   ├── auth.service.js     # Auth business logic
│   │   │   └── task.service.js     # Task business logic
│   │   ├── utils/
│   │   │   ├── ApiError.js         # Custom error class
│   │   │   ├── asyncHandler.js     # Async wrapper
│   │   │   ├── pagination.js       # Pagination helpers
│   │   │   └── response.js         # Response formatters
│   │   ├── validators/
│   │   │   ├── auth.validator.js   # Auth validation schemas
│   │   │   └── task.validator.js   # Task validation schemas
│   │   ├── prisma/
│   │   │   └── seed.js             # Database seeder
│   │   ├── app.js                  # Express app setup
│   │   └── server.js               # Server entry point
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConfirmModal.jsx    # Delete confirmation
│   │   │   ├── Navbar.jsx          # Navigation bar
│   │   │   ├── Pagination.jsx      # Page navigation
│   │   │   ├── ProtectedRoute.jsx  # Auth route guard
│   │   │   ├── TaskCard.jsx        # Task display card
│   │   │   └── TaskModal.jsx       # Create/Edit modal
│   │   ├── context/
│   │   │   └── AuthContext.jsx     # Auth state management
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx       # Login page
│   │   │   ├── RegisterPage.jsx    # Registration page
│   │   │   └── DashboardPage.jsx   # Main dashboard
│   │   ├── services/
│   │   │   └── api.js              # Axios API client
│   │   ├── App.jsx                 # Router setup
│   │   ├── main.jsx                # Entry point
│   │   └── index.css               # Design system
│   ├── index.html
│   ├── vite.config.js
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── postman_collection.json
└── README.md
```

---

### 🚀 Portable Review Mode (SQLite)
For your convenience during review, I have pre-configured this project to use **SQLite**. 
- **Zero Configuration**: No need to install PostgreSQL or Docker to run this demo.
- **Out-of-the-box**: The project works immediately after `npm install`.
- **Database File**: The data is stored in `backend/prisma/dev.db`.

*Note: The project is fully compatible with PostgreSQL. To switch to production DB, simply update the provider in `schema.prisma` and the `DATABASE_URL` in `.env`.*

---

## 🏁 Getting Started

### 1. Install & Initialize
```bash
# Backend Setup
cd backend
npm install
node ./node_modules/prisma/build/index.js generate
node ./node_modules/prisma/build/index.js migrate dev --name init
node src/prisma/seed.js
node src/server.js

# Frontend Setup (Parallel terminal)
cd frontend
npm install
node ./node_modules/vite/bin/vite.js
```


Backend will be running at: **http://localhost:5000**
Swagger docs at: **http://localhost:5000/api-docs**

### 3. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will be running at: **http://localhost:5173**

### 4. Test Credentials

| Role  | Email              | Password  |
|-------|--------------------|-----------|
| Admin | admin@taskapi.com  | admin123  |
| User  | john@taskapi.com   | user123   |

---

## 📚 API Documentation

Interactive Swagger documentation is available at:

```
http://localhost:5000/api-docs
```

JSON spec available at:

```
http://localhost:5000/api-docs.json
```

---

## 🔗 API Endpoints

### Authentication

| Method | Endpoint               | Description         | Access  |
|--------|------------------------|---------------------|---------|
| POST   | `/api/v1/auth/register`| Register new user   | Public  |
| POST   | `/api/v1/auth/login`   | Login & get JWT     | Public  |
| GET    | `/api/v1/auth/profile` | Get own profile     | Private |

### Tasks

| Method | Endpoint              | Description          | Access  |
|--------|-----------------------|----------------------|---------|
| POST   | `/api/v1/tasks`       | Create a task        | Private |
| GET    | `/api/v1/tasks`       | Get all tasks (paginated) | Private |
| GET    | `/api/v1/tasks/:id`   | Get task by ID       | Private |
| PUT    | `/api/v1/tasks/:id`   | Update a task        | Private |
| DELETE | `/api/v1/tasks/:id`   | Delete a task        | Private |

**Query Parameters for GET /tasks:**
- `page` — Page number (default: 1)
- `limit` — Items per page (default: 10, max: 100)
- `status` — Filter: `pending`, `in_progress`, `completed`
- `search` — Search by task title

### Health

| Method | Endpoint           | Description    | Access |
|--------|--------------------|----------------|--------|
| GET    | `/api/v1/health`   | Health check   | Public |

---

## 🗄 Database Schema

```sql
-- Users table
CREATE TABLE users (
    id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name       VARCHAR(50) NOT NULL,
    email      VARCHAR(255) UNIQUE NOT NULL,
    password   VARCHAR(255) NOT NULL,
    role       VARCHAR(10) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Tasks table
CREATE TABLE tasks (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title       VARCHAR(200) NOT NULL,
    description TEXT,
    status      VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
    user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at  TIMESTAMP DEFAULT NOW(),
    updated_at  TIMESTAMP DEFAULT NOW()
);

-- Index for faster queries on user's tasks
CREATE INDEX idx_tasks_user_id ON tasks(user_id);
```

---

## ⚙️ Environment Variables

| Variable              | Description                    | Default                    |
|-----------------------|--------------------------------|----------------------------|
| `NODE_ENV`            | Environment mode               | `development`              |
| `PORT`                | Server port                    | `5000`                     |
| `DATABASE_URL`        | PostgreSQL connection string   | *required*                 |
| `JWT_SECRET`          | JWT signing secret             | *required*                 |
| `JWT_EXPIRES_IN`      | Token expiration               | `7d`                       |
| `CORS_ORIGIN`         | Allowed CORS origin            | `http://localhost:5173`    |
| `RATE_LIMIT_WINDOW_MS`| Rate limit window (ms)        | `900000` (15 min)          |
| `RATE_LIMIT_MAX`      | Max requests per window        | `100`                      |
| `DEFAULT_PAGE_SIZE`   | Default pagination size        | `10`                       |
| `MAX_PAGE_SIZE`       | Max pagination size            | `100`                      |

---

## 🐳 Docker Deployment

### Quick Start with Docker Compose

```bash
# Build and start all services
docker-compose up -d --build

# Run database migrations
docker exec taskapi_backend npx prisma migrate deploy

# Seed database
docker exec taskapi_backend node src/prisma/seed.js

# View logs
docker-compose logs -f
```

**Services:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Swagger Docs: http://localhost:5000/api-docs
- PostgreSQL: localhost:5432
- Redis: localhost:6379

### Stop Services

```bash
docker-compose down        # Stop containers
docker-compose down -v     # Stop + remove volumes
```

---

## 📮 Postman Collection

Import `postman_collection.json` into Postman:

1. Open Postman
2. Click **Import** → Select `postman_collection.json`
3. The collection includes auto-token-extraction scripts
4. Run "Login" first — the token is automatically saved for subsequent requests

---

## 📈 Scalability Notes

### 1. Microservices-Ready Architecture

The codebase follows a **modular, service-oriented architecture** that maps directly to microservice boundaries:

```
┌─────────────────────────────────────────────────┐
│                  API Gateway                     │
│            (Express + Rate Limiting)             │
├──────────────┬──────────────┬───────────────────┤
│  Auth Service│ Task Service │  Future Services   │
│  ┌─────────┐ │ ┌──────────┐│  ┌──────────────┐  │
│  │Controller│ │ │Controller││  │ Notification │  │
│  │ Service  │ │ │ Service  ││  │  Analytics   │  │
│  │Validator │ │ │Validator ││  │  File Upload │  │
│  └─────────┘ │ └──────────┘│  └──────────────┘  │
└──────────────┴──────────────┴───────────────────┘
```

Each module (auth, tasks) has self-contained **controllers → services → validators** that can be extracted into independent microservices with minimal refactoring. Shared utilities (error handling, auth middleware) become shared libraries or an API gateway layer.

### 2. Redis Caching Support

The Docker Compose already includes a **Redis** container. Integration points:

```javascript
// Example: Cache task list (future implementation)
const redis = require('redis');
const client = redis.createClient({ url: process.env.REDIS_URL });

// Cache GET /tasks responses
const cacheKey = `tasks:${userId}:${page}:${status}`;
const cached = await client.get(cacheKey);
if (cached) return JSON.parse(cached);

// Set with TTL
await client.setEx(cacheKey, 300, JSON.stringify(result)); // 5 min TTL
```

**Recommended cache targets:**
- Task listing results (per-user, per-filter combination)
- User profile data
- JWT token blacklist for logout
- Rate limiting counters (replace in-memory)

### 3. Docker Deployment Ready

The project includes production Dockerfiles and a multi-service `docker-compose.yml`:

- **Backend:** Node.js Alpine image with Prisma client generation
- **Frontend:** Multi-stage build (Node build → Nginx serve) with SPA routing
- **PostgreSQL:** Persistent volume, health checks
- **Redis:** Persistent volume, health checks
- **Networking:** Internal Docker network for service communication

### 4. Load Balancing Ready

The stateless backend design (JWT, no server-side sessions) enables horizontal scaling:

```nginx
# nginx.conf — Round-robin load balancer
upstream backend_pool {
    server backend_1:5000;
    server backend_2:5000;
    server backend_3:5000;
}

server {
    listen 80;
    location /api {
        proxy_pass http://backend_pool;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

**Why it works:**
- **Stateless JWT auth** — no sticky sessions needed
- **Database connection pooling** via Prisma
- **No in-memory state** — all data in PostgreSQL/Redis
- **Health check endpoint** at `/api/v1/health` for load balancer probes
- Docker Compose can be extended with `deploy.replicas` for Swarm mode

### 5. Additional Scalability Paths

| Concern          | Solution                                         |
|------------------|--------------------------------------------------|
| Message Queues   | Add RabbitMQ/Kafka for async task processing     |
| Full-text Search | Integrate Elasticsearch for advanced search      |
| File Storage     | Add S3/MinIO for task attachments                |
| Monitoring       | Add Prometheus + Grafana dashboards              |
| CI/CD            | GitHub Actions pipeline for test → build → deploy|
| Database Scaling | Read replicas + connection pooling (PgBouncer)   |

---

## 📜 License

This project is licensed under the MIT License.

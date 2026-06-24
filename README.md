# Project & Task Management API

RESTful API for managing projects and tasks with JWT authentication, built as a technical assessment project.

## Tech Stack

| Category | Technology |
|----------|------------|
| Runtime | Node.js 18+ |
| Framework | Express.js |
| Language | TypeScript |
| Database | PostgreSQL |
| ORM | Sequelize |
| Authentication | JWT |
| Validation | Zod |
| API Docs | Swagger (OpenAPI 3) |
| Testing | Jest + Supertest |
| Containerization | Docker Compose |

## Features

- **Authentication**: User registration and login with bcrypt-hashed passwords and JWT tokens
- **Projects**: Full CRUD for projects owned by the authenticated user
- **Tasks**: Full CRUD for tasks nested under projects
- **Filtering**: Filter tasks by `status` and `priority`
- **Pagination & Sorting**: List endpoints support `page`, `limit`, `sortBy`, and `sortOrder`
- **RBAC**: Admin users can access all projects; members can only access their own
- **Layered Architecture**: routes → controllers → services → models
- **Input Validation**: Zod schemas on all endpoints
- **Error Handling**: Consistent error responses with proper HTTP status codes

## Project Structure

```
src/
├── config/          # Environment, database, Swagger
├── controllers/     # Request handlers
├── middleware/      # Auth, validation, error handling
├── migrations/      # Sequelize migrations
├── models/          # Sequelize models
├── routes/          # Express routes
├── seeders/         # Database seed data
├── services/        # Business logic
├── utils/           # Helpers and custom errors
├── validators/      # Zod schemas
└── __tests__/       # Integration tests
```

## Prerequisites

- Node.js 18+
- Docker & Docker Compose (for PostgreSQL)
- npm

## Getting Started

### 1. Clone and install dependencies

```bash
git clone <your-repo-url>
cd TechnicalAssessmentTask
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` if needed. Default values work with the included Docker Compose setup.

### 3. Start PostgreSQL

```bash
docker compose up -d
```

### 4. Run migrations and seed data

```bash
npm run db:migrate
npm run db:seed
```

### 5. Start the development server

```bash
npm run dev
```

The API will be available at `http://localhost:3000`.

## API Documentation

- **Swagger UI**: [http://localhost:3000/api/docs](http://localhost:3000/api/docs)
- **OpenAPI JSON**: [http://localhost:3000/api/docs.json](http://localhost:3000/api/docs.json)
- **Postman Collection**: `postman/Project-Task-API.postman_collection.json`

## Seed Data

After running `npm run db:seed`, the following accounts are available:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | Password123! |
| Member | member@example.com | Password123! |

A sample project and tasks are also created for the member user.

## API Endpoints

### Auth (public)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT |

### Projects (protected)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/projects` | Create a project |
| GET | `/api/projects` | List projects (paginated) |
| GET | `/api/projects/:id` | Get project by ID |
| PUT | `/api/projects/:id` | Update project |
| DELETE | `/api/projects/:id` | Delete project |

### Tasks (protected)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/projects/:projectId/tasks` | Create a task |
| GET | `/api/projects/:projectId/tasks` | List tasks (filterable, paginated) |
| GET | `/api/projects/:projectId/tasks/:taskId` | Get task by ID |
| PUT | `/api/projects/:projectId/tasks/:taskId` | Update task |
| DELETE | `/api/projects/:projectId/tasks/:taskId` | Delete task |

All protected endpoints require the header:

```
Authorization: Bearer <your-jwt-token>
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Compile TypeScript |
| `npm start` | Run compiled production build |
| `npm run db:migrate` | Run database migrations |
| `npm run db:seed` | Seed demo data |
| `npm run db:reset` | Reset DB (undo all, migrate, seed) |
| `npm test` | Run integration tests |

## Implementation Notes

- **Ownership**: Projects are owned by the user who creates them. Tasks inherit access through their parent project.
- **Admin role**: Admins can view and manage all projects across users. Members are restricted to their own projects.
- **Cascade deletes**: Deleting a project removes all associated tasks.
- **Password policy**: Minimum 8 characters with uppercase, lowercase, and a number.
- **JWT expiry**: Configurable via `JWT_EXPIRES_IN` (default: 24h).

## Testing

Ensure PostgreSQL is running, then:

```bash
npm test
```

Tests use `sequelize.sync({ force: true })` in an isolated test flow and do not require the seed data.

## Production Build

```bash
npm run build
npm start
```

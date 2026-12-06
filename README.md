# Common Ground — Oracle Store Rating Platform

React/Vite frontend and an Express REST API backed exclusively by Oracle Database through the official `oracledb` driver. The application has admin, user, and store owner roles, JWT authentication, bcrypt password hashing, Zod input validation, paginated listings, and SQL based rating aggregates.

## Requirements

- Node.js 20+ and npm
- Oracle Database with a reachable service name (the local configuration in this workspace uses `XE`)
- An Oracle application schema with permission to create tables and use identity columns

## Oracle setup

Create a dedicated schema using an Oracle administrator account, then connect as that schema and run the scripts in order:

```sql
CREATE USER store_rating_app IDENTIFIED BY "choose-a-strong-password";
GRANT CREATE SESSION, CREATE TABLE TO store_rating_app;
ALTER USER store_rating_app QUOTA UNLIMITED ON USERS;
```

```powershell
sqlplus store_rating_app@localhost:1521/XE
@backend/database/schema.sql
@backend/database/seed.sql
```

The schema script creates normalized `USERS`, `STORES`, and `RATINGS` tables with identity primary keys, foreign keys, unique constraints, rating and role checks, and indexes. Ratings are unique per user/store; averages are calculated from `AVG()` at read time. The optional seed uses bcrypt hashes and the demo password `DemoPass1!`.

## Configuration

Copy `backend/.env.example` to `backend/.env` and set values for your environment. The backend reads Oracle credentials only from environment variables:

```dotenv
ORACLE_USER=store_rating_app
ORACLE_PASSWORD=your_oracle_password
ORACLE_CONNECT_STRING=localhost:1521/XE
JWT_SECRET=replace-with-a-random-secret-at-least-32-characters-long
JWT_EXPIRES_IN=7d
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Optionally copy `frontend/.env.example` to `frontend/.env`; its default API URL is `http://localhost:5000/api`.

## Run locally

In separate terminals:

```powershell
cd backend
npm install
npm run dev
```

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Public registration creates regular users. Local demo accounts:

| Role | Username | Password |
|---|---|---|
| Administrator | `admin@example.com` | `DemoPass1!` |
| User | `user@example.com` | `DemoPass1!` |
| Store owner | `owner@example.com` | `DemoPass1!` |

These are local demo credentials. Change them before using the app outside a local development environment. Oracle database credentials belong only in `backend/.env` and should not be added to this README.

## API overview

All routes use `/api`; protected routes require `Authorization: Bearer <token>`.

| Area | Endpoints |
|---|---|
| Auth | `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`, `PUT /auth/change-password` |
| Admin | `GET /admin/dashboard`, `POST /admin/users`, `GET /admin/users`, `GET /admin/users/:id`, `POST /admin/stores`, `GET /admin/stores` |
| User | `GET /stores`, `GET /stores/:id`, `POST /stores/:id/ratings`, `PUT /stores/:id/ratings`, `GET /users/me/ratings` |
| Store owner | `GET /owner/dashboard`, `GET /owner/ratings`, `GET /owner/store` |

Lists support bounded pagination, allowlisted sorting, and validated filters. SQL data values use binds. Multi statement store creation and rating upserts commit or roll back transactions. The database module reuses a bounded Oracle connection pool and closes it on shutdown.
echo "# Roxiler" >> README.md
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/Nikhil62738/Roxiler.git
git push -u origin main"# Roxiler" 

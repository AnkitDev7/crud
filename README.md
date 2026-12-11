# Employee Management System

Full-stack CRUD app: **React (Vite)** frontend + **Spring Boot 3** REST API + **MySQL** database.

```
employee-management-system/
├── backend/     Spring Boot (Java 17, Maven, Spring Data JPA)
├── frontend/    React 18 + Vite + React Router + Axios
└── database/    schema.sql (optional manual setup)
```

## Features
- List employees with live search (name, email, department, job title)
- Add, edit and delete employees
- Client-side and server-side validation (required fields, valid email, unique email)
- Sample data seeded automatically on first run

## Prerequisites
- Java 17+
- Maven 3.8+ (or use your IDE's Maven support)
- Node.js 18+ and npm
- MySQL 8+ running locally

## 1. Database
The backend creates the `employee_db` database and `employees` table automatically.
Just make sure MySQL is running, then set your credentials in
`backend/src/main/resources/application.properties`:

```
spring.datasource.username=root
spring.datasource.password=root
```

(Prefer manual setup? Run `database/schema.sql` in MySQL.)

## 2. Run the backend
```
cd backend
mvn spring-boot:run
```
API runs at http://localhost:8080

## 3. Run the frontend
```
cd frontend
npm install
npm run dev
```
App runs at http://localhost:5173

## REST API

| Method | Endpoint                | Description                         |
|--------|-------------------------|-------------------------------------|
| GET    | /api/employees          | List all (optional `?q=search`)     |
| GET    | /api/employees/{id}     | Get one employee                    |
| POST   | /api/employees          | Create employee                     |
| PUT    | /api/employees/{id}     | Update employee                     |
| DELETE | /api/employees/{id}     | Delete employee                     |

Sample POST body:
```json
{
  "firstName": "Meera",
  "lastName": "Nair",
  "email": "meera.nair@example.com",
  "phone": "9988776655",
  "department": "Engineering",
  "jobTitle": "QA Engineer",
  "salary": 650000,
  "joiningDate": "2025-02-03"
}
```

## Configuration
- Frontend API URL: `frontend/.env` (`VITE_API_URL`)
- Allowed CORS origin: `app.cors.allowed-origin` in `application.properties`
- Backend port: `server.port` in `application.properties`

## Troubleshooting
- **Access denied for user** – fix the MySQL username/password in `application.properties`.
- **"Could not load employees"** in the UI – backend isn't running or CORS origin/port differs.
- **Port 5173 changed** – update `app.cors.allowed-origin` to match.

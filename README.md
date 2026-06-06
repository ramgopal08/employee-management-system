# Employee Management System

A full-stack Employee Management System built with **React.js**, **Spring Boot**, and **MySQL**.

## Features
- Add, update, delete, and view employees
- JWT-based authentication and role management
- Search and filter employees by department/name
- Pagination for large datasets
- REST API with 15+ endpoints

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React.js, HTML, CSS |
| Backend | Java Spring Boot, REST API |
| Database | MySQL |
| Auth | JWT |
| Tools | Postman, Git |

## Getting Started

### Backend
```bash
cd backend
# Update DB credentials in src/main/resources/application.properties
mvn spring-boot:run
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/employees | Get all employees (paginated) |
| GET | /api/employees/{id} | Get employee by ID |
| POST | /api/employees | Add new employee |
| PUT | /api/employees/{id} | Update employee |
| DELETE | /api/employees/{id} | Delete employee |
| GET | /api/employees/search?name= | Search employees |
| GET | /api/departments | Get all departments |

## Author
**Mandala Ram Gopal** — [GitHub](https://github.com/ramgopal08)

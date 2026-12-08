# Student Management REST API

A RESTful API for managing students and users, built with Node.js, Express.js, PostgreSQL, and Prisma ORM.

## Technologies Used

- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- JSON Web Token (JWT)
- bcryptjs
- Zod
- dotenv
- Postman
- Git and GitHub

## Features

### Authentication

- User registration
- User login
- JWT authentication
- Get current user profile
- Logout

### Student Management

- Create a student (Admin only)
- Get all students
- Get student by ID
- Update student (Admin only)
- Delete student (Admin only)
- Search students
- Filter students by course and status
- View student statistics (Admin only)

### Role-Based Authorization

The system supports two roles:

- **ADMIN:** Can manage students and view statistics.
- **USER:** Can view, search, and filter students.

## Project Structure

```text
student_management/
│
├── prisma/
│   ├── migrations/
│   └── schema.prisma
│
├── src/
│   ├── config/
│   │   └── prisma.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── student.controller.js
│   │
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   ├── role.middleware.js
│   │   └── error.middleware.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── student.routes.js
│   │
│   ├── services/
│   │   ├── auth.service.js
│   │   └── student.service.js
│   │
│   ├── utils/
│   │   └── token.js
│   │
│   └── validators/
│       ├── auth.validator.js
│       └── student.validator.js
│
├── server.js
├── prisma.config.ts
├── package.json
├── package-lock.json
├── .env
├── .gitignore
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd student_management
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file and configure:

```env
PORT=6000
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_secret_key"
JWT_EXPIRES_IN="1d"
```

Do not share or upload your `.env` file.

### 5. Run database migration

```bash
npx prisma migrate dev
```

### 6. Generate Prisma Client

```bash
npx prisma generate
```

### 7. Start the server

Development mode:

```bash
npm run dev
```

The API runs at:

```text
http://localhost:6000
```

## API Endpoints

### Authentication

| Method | Endpoint             | Description      |
| ------ | -------------------- | ---------------- |
| POST   | `/api/auth/register` | Register user    |
| POST   | `/api/auth/login`    | Login user       |
| GET    | `/api/auth/me`       | Get current user |
| POST   | `/api/auth/logout`   | Logout           |

### Students

| Method | Endpoint               | Description        | Access        |
| ------ | ---------------------- | ------------------ | ------------- |
| POST   | `/api/students`        | Create student     | ADMIN         |
| GET    | `/api/students`        | Get all students   | Authenticated |
| GET    | `/api/students/:id`    | Get student by ID  | Authenticated |
| PUT    | `/api/students/:id`    | Update student     | ADMIN         |
| DELETE | `/api/students/:id`    | Delete student     | ADMIN         |
| GET    | `/api/students/search` | Search students    | Authenticated |
| GET    | `/api/students/filter` | Filter students    | Authenticated |
| GET    | `/api/students/stats`  | Student statistics | ADMIN         |

## Testing

Use Postman to test the API endpoints.

For protected endpoints, provide a JWT token using:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Database

The project uses PostgreSQL with Prisma ORM.

Main database models:

- User
- Student

## Author

Student Management API Project

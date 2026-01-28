# Mini CRM Backend – Prysm Labs Assignment

## 📖 Overview

A robust backend system built using NestJS, PostgreSQL, and Prisma. This project demonstrates industry-standard practices including JWT-based authentication, role-based authorization (RBAC), clean architecture, and production-ready REST APIs.

## 🛠 Tech Stack

- **Framework:** NestJS (TypeScript)
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Auth:** JWT Authentication & Passport.js
- **Documentation:** Swagger UI
- **Validation:** class-validator & class-transformer

## ✨ Features

- **User Authentication:** Secure Register and Login flows.
- **RBAC:** Role-based access control with ADMIN and EMPLOYEE tiers.
- **User Management:** Admin-only access to view and update user roles.
- **Customer CRM:** Full CRUD operations with pagination and keyword search.
- **Task Management:** Assign tasks and track status updates.
- **API Docs:** Fully interactive Swagger documentation.

## ⚙️ Setup Instructions

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPO_URL>
cd mini-crm-backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env` file in the project root and configure your credentials.
> ⚠️ Make sure PostgreSQL is running locally before running migrations.


**Example (.env):**

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/mini_crm"
JWT_SECRET="supersecretkey"
JWT_EXPIRES_IN="1d"
```

### 4. Database Migration (Prisma)

Run the following command to sync your schema with PostgreSQL and generate the Prisma Client:

```bash
npx prisma migrate dev
```

### 5. Start the Server

```bash
# development mode
npm run start:dev
```

The server will be running at: `http://localhost:3000`

## 📑 API Documentation

Swagger UI is available for interactive testing at: **[http://localhost:3000/api](http://localhost:3000/api)**

### How to test protected routes:

1. Login via `/auth/login`
2. Copy the `accessToken` from the response
3. Click the **Authorize 🔒** button at the top of the Swagger page
4. Enter: `Bearer <your_access_token>`

## 🚀 API Endpoints

| Category | Method | Endpoint | Access |
|----------|--------|----------|--------|
| Auth | POST | `/auth/register` | Public |
| Auth | POST | `/auth/login` | Public |
| Users | GET | `/users` | Admin |
| Users | PATCH | `/users/:id` | Admin |
| Customers | POST | `/customers` | Admin |
| Customers | GET | `/customers?search=...` | Admin/Employee |
| Tasks | POST | `/tasks` | Admin |
| Tasks | PATCH | `/tasks/:id/status` | Admin/Employee |

## 📮 Postman Setup

### One-time Configuration:

1. **Import the collection** into Postman
2. **Run** Auth → Login endpoint
3. **Copy** the `accessToken` from the response
4. Go to **Collection → Variables**
5. **Paste token** into the `token` variable:
   ```
   token = <accessToken>
   ```
6. **Save** the collection

All subsequent requests will automatically use this token in the Authorization header.

## 🧪 API Testing (curl)

### Login:

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"soham@test.com","password":"password123"}'
```

### Create Customer (Admin Only):

```bash
curl -X POST http://localhost:3000/customers \
  -H "Authorization: Bearer <ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"name":"Google","email":"contact@google.com","phone":"9999999999"}'
```

### Search Customers:

```bash
curl -X GET "http://localhost:3000/customers?search=google" \
  -H "Authorization: Bearer <ACCESS_TOKEN>"
```

## ⚠️ Error Handling

The API returns standard HTTP status codes:

- **400** – Validation errors
- **401** – Unauthorized (Missing/Expired token)
- **403** – Forbidden (Insufficient permissions)
- **404** – Not Found
- **409** – Conflict (User already exists)

## 👤 Author

[SOHAM-GADEKAR](https://github.com/SOHAM-GADEKAR)
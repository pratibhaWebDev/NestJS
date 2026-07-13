# 🎓 My NestJS & Prisma Learning Guide

Welcome to your personal NestJS & Prisma learning repository! This document breaks down the core concepts, architecture, and commands used in this project to help you master backend development.

---

## 🏗️ Project Architecture & Flow

This project is a NestJS application using **Prisma ORM** to connect to a **PostgreSQL** database. Here is how the components interact:

```mermaid
graph TD
    Client[Client / Postman] -->|HTTP Request| Controller[UserController]
    Controller -->|Calls Methods| Service[UserService]
    Service -->|Uses Database Client| Prisma[PrismaService]
    Prisma -->|Queries| DB[(PostgreSQL Database)]
```

---

## 🧩 Key Concepts Explained

### 1. NestJS Architecture
NestJS is built using modules, controllers, and services:

*   **Modules (`*.module.ts`)**: Used to organize code and define the boundaries of your feature. Every app has at least one root module (e.g., [app.module.ts](file:///Users/pratibha875695gmail.com/NestJS/testing/src/app.module.ts)).
*   **Controllers (`*.controller.ts`)**: Responsible for handling incoming **HTTP Requests** and returning responses to the client. (e.g., [user.controller.ts](file:///Users/pratibha875695gmail.com/NestJS/testing/src/user/user.controller.ts)).
*   **Services / Providers (`*.service.ts`)**: Contains the **Business Logic**. Services are injected into controllers using Dependency Injection. (e.g., [user.service.ts](file:///Users/pratibha875695gmail.com/NestJS/testing/src/user/user.service.ts)).

### 2. Database Integration with Prisma ORM
Prisma makes database interactions easy, type-safe, and secure:

*   **Prisma Schema (`schema.prisma`)**: Defines your database connection and tables. In [schema.prisma](file:///Users/pratibha875695gmail.com/NestJS/testing/prisma/schema.prisma), you have defined a `User` model:
    ```prisma
    model User {
      id   Int    @id @default(autoincrement())
      name String
      age  Int
    }
    ```
*   **Prisma Service**: Wraps the Prisma Client so it can be injected across modules. (e.g., [prisma.service.ts](file:///Users/pratibha875695gmail.com/NestJS/testing/src/prisma/prisma.service.ts)).

---

## 🛠️ Essential Commands & Workflow

### 1. Project Setup
Install all dependencies first:
```bash
npm install
```

### 2. Database Migrations & Client Generation
When you modify `schema.prisma`, you need to apply changes to the database and generate the TS client:
```bash
# Push changes directly to DB (useful for prototyping)
npx prisma db push

# Generate Prisma Client code
npx prisma generate
```

### 3. Running the Server
Start the development server with hot-reload enabled:
```bash
npm run start:dev
```
The server usually runs on **http://localhost:3000**.

---

## 🌐 API Reference

### User Endpoint: `/user`

| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| **GET** | `/user` | Retrieve all users | *None* |
| **POST** | `/user` | Create a new user | `{ "name": "John Doe", "age": 25 }` |

---

## 🧪 Testing the APIs

You can use **Postman**, **cURL**, or VS Code Rest Client to test the API.

#### Example POST request using cURL:
```bash
curl -X POST http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice", "age": 22}'
```

#### Example GET request using cURL:
```bash
curl http://localhost:3000/user
```

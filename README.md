# 🚀 NestJS Learning & Testing Workspace

Welcome! This repository serves as a learning space and hands-on playground for building backend applications using **NestJS**, **Prisma ORM**, and **PostgreSQL**.

---

## 📂 Repository Structure

*   **[testing/](file:///Users/pratibha875695gmail.com/NestJS/testing)** - The primary NestJS project folder containing the backend application.
    *   **[src/](file:///Users/pratibha875695gmail.com/NestJS/testing/src)** - Contains the main source code (Controllers, Modules, Services).
    *   **[prisma/](file:///Users/pratibha875695gmail.com/NestJS/testing/prisma)** - Contains the Prisma database schema (`schema.prisma`).
    *   **[Read.md](file:///Users/pratibha875695gmail.com/NestJS/testing/Read.md)** - 📖 Step-by-step developer learning guide for this project.

---

## 🛠️ Tech Stack & Key Features

*   **Framework**: [NestJS](https://nestjs.com/) (Node.js progressive framework)
*   **Database ORM**: [Prisma](https://www.prisma.io/) (Type-safe database client)
*   **Database**: PostgreSQL
*   **Features**:
    *   Fully structured User module.
    *   CRUD operations for User creation and retrieval.
    *   Pre-configured testing setup (unit & spec files).

---

## 🚀 Getting Started

Follow these steps to set up and run the application locally:

### 1. Prerequisites
Ensure you have the following installed:
*   [Node.js](https://nodejs.org/) (v18 or higher recommended)
*   [PostgreSQL](https://www.postgresql.org/) database running

### 2. Installation
Navigate to the project folder and install dependencies:
```bash
cd testing
npm install
```

### 3. Environment Setup
Configure your database connection inside `testing/.env`:
```env
DATABASE_URL="postgresql://<username>:<password>@localhost:5432/<database_name>?schema=public"
```

### 4. Database Setup & Client Generation
Sync your database schema with PostgreSQL and generate the Prisma client:
```bash
npx prisma db push
npx prisma generate
```

### 5. Running the Application
Start the development server with hot-reloading:
```bash
npm run start:dev
```
The server will start on **http://localhost:3000**.

---

## 🧪 Testing the APIs

Once the server is running, you can test the user endpoints:

*   **Create a User (POST)**:
    ```bash
    curl -X POST http://localhost:3000/user \
      -H "Content-Type: application/json" \
      -d '{"name": "Pratibha", "age": 23}'
    ```
*   **Get All Users (GET)**:
    ```bash
    curl http://localhost:3000/user
    ```

---

## 📘 Deep Dive & Learning Guide
For a deep dive into how controllers, services, modules, and Prisma work under the hood in this project, check out the dedicated **[testing/Read.md](file:///Users/pratibha875695gmail.com/NestJS/testing/Read.md)**.

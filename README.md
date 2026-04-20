# Multi-Tenant SaaS API

A robust backend for a multi-tenant SaaS application, built with Node.js, Express, and Sequelize. This API supports multi-tenant isolation, user authentication, role-based access control, and audit logging.

## 🚀 Features

- **Multi-Tenancy**: Data isolation between different tenants.
- **Authentication**: JWT-based authentication for secure access.
- **Role-Based Access Control (RBAC)**: Manage user permissions based on roles.
- **Project Management**: CRUD operations for projects within each tenant.
- **Audit Logging**: Track all important actions for security and compliance.
- **Swagger Documentation**: Interactive API documentation at `/api-docs`.
- **Database Sync**: Automated database synchronization with Sequelize.

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express
- **Database**: PostgreSQL (via Sequelize)
- **Security**: JSON Web Tokens (JWT), BcryptJS
- **Documentation**: Swagger UI, Swagger JSDoc

## 📦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or later)
- [PostgreSQL](https://www.postgresql.org/)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/Multi-tenant.git
   cd Multi-tenant
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   - Create a `.env` file based on `.env.example`.
   - Update the database credentials and JWT secret.

4. Start the server:
   ```bash
   npm start
   ```
   For development:
   ```bash
   npm run dev
   ```

## 📚 API Documentation

Once the server is running, you can access the interactive API documentation at:
`http://localhost:3000/api-docs`

## 🛣️ API Routes

- `POST /auth/login` - Login and get JWT
- `GET /projects` - List all projects (filtered by tenant)
- `POST /projects` - Create a new project
- `GET /users` - Manage users
- `GET /audit-logs` - View activity history

## 🛡️ License

This project is licensed under the MIT License.

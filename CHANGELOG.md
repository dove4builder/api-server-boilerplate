# Changelog

## [1.0.0] - [2026-02-25]

### Added
- **NestJS 11** - Latest version with modern TypeScript support
- **JWT Token configuration**
  - Access & refresh tokens
  - Global authentication guard
- **Role-Based Access Control (RBAC)**
  - `@AccessTo()` decorator for role restrictions
  - `@IsPublic()` decorator for public routes
  - ADMIN and STANDARD roles
- **Docker & Docker Compose** - Containerized development environment
- **Prisma 6 ORM** - Type-safe database access with PostgreSQL
- **Zod Validation** - Runtime type validation with automatic Swagger schema generation
- **Biome (Linting & Formatting)** - Fast all-in-one toolchain
- **Swagger/OpenAPI Documentation** - Auto-generated API documentation with interactive UI
- **Winston Logger** - Structured logging with file and console outputs
- **CRUD Operations** - Complete user management
- **Forgot Password** - Password reset functionality
- **Multi-Tenant & Permissions** - Tenant API + permission assignment module
- **Message Queue** - Bull queue module with enqueue & retry support
- **Path Aliases** - Clean imports with `@src`, `@user`, `@auth`, etc.

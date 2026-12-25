# StockFlow

A simple inventory management system for small businesses. Manage products and categories, track stock levels, and record stock entries and exits.

## Tech Stack

- Java 25
- Spring Boot (REST API, Spring Data JPA, Validation)
- React (Vite)
- PostgreSQL 17
- Docker

## Getting Started

### Prerequisites

- Java 25
- Node.js
- Docker

### Run

Everything at once:

```bash
./start.sh
```

Or step by step:

1. Start the database:

   ```bash
   docker compose up -d
   ```

2. Start the backend:

   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

3. Start the frontend:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Project Structure

- `backend/` – Spring Boot API
- `frontend/` – React app
- `docker-compose.yaml` – PostgreSQL database
- `stockflow.md` – Technical specification (Portuguese)

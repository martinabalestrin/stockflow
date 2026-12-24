# StockFlow

A simple inventory management system for small businesses. Manage products and categories, track stock levels, and record stock entries and exits.

## Tech Stack

- Java 25
- Spring Boot (REST API, Spring Data JPA, Validation)
- PostgreSQL 17
- Docker

## Getting Started

### Prerequisites

- Java 25
- Docker

### Run

1. Start the database:

   ```bash
   docker compose up -d
   ```

2. Start the backend:

   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

## Project Structure

- `backend/` – Spring Boot API
- `docker-compose.yaml` – PostgreSQL database
- `stockflow.md` – Technical specification (Portuguese)

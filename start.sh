#!/usr/bin/env bash
set -e

cd "$(dirname "$0")"

echo "Starting database..."
docker compose up -d

echo "Starting backend..."
(cd backend && ./mvnw spring-boot:run) &
BACKEND_PID=$!

echo "Starting frontend..."
(cd frontend && npm install && npm run dev) &
FRONTEND_PID=$!

trap 'kill $BACKEND_PID $FRONTEND_PID 2>/dev/null' INT TERM EXIT

wait

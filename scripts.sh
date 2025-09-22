#!/bin/bash

# Employee Directory Docker Scripts

case "$1" in
  "start")
    echo "🚀 Starting Employee Directory (Production)"
    docker compose up --build
    ;;
  "dev")
    echo "🛠️ Starting Employee Directory (Development)"
    echo "   Includes MongoDB Express at http://localhost:8088"
    echo "   Username: admin | Password: admin123"
    docker compose -f docker-compose.dev.yml up --build
    ;;
  "stop")
    echo "🛑 Stopping all services"
    docker compose down
    docker compose -f docker-compose.dev.yml down
    ;;
  "seed")
    echo "🌱 Seeding database with sample data"
    # Check if dev container is running, otherwise use production container
    if docker ps --format "table {{.Names}}" | grep -q "employee-directory-backend-dev"; then
      docker exec employee-directory-backend-dev npm run seed
    elif docker ps --format "table {{.Names}}" | grep -q "employee-directory-backend"; then
      docker exec employee-directory-backend npm run seed:prod
    else
      echo "❌ No backend container found. Please start the application first."
      echo "   Use: ./scripts.sh dev (for development) or ./scripts.sh start (for production)"
    fi
    ;;
  "logs")
    echo "📋 Showing logs for all services"
    docker compose logs -f
    ;;
  "clean")
    echo "🧹 Cleaning up Docker resources"
    docker compose down -v
    docker system prune -f
    ;;
  "reset")
    echo "🔄 Resetting everything (clean + rebuild)"
    docker compose down -v
    docker system prune -f
    docker compose up --build
    ;;
  "check")
    echo "🔍 Checking Docker setup..."
    echo "Docker version:"
    docker --version
    echo ""
    echo "Docker Compose version:"
    if docker compose version >/dev/null 2>&1; then
      docker compose version
      echo "✅ Docker Compose V2 is available"
    elif command -v docker-compose >/dev/null 2>&1; then
      docker-compose --version
      echo "⚠️  You're using Docker Compose V1 (deprecated)"
      echo "   Consider upgrading to Docker Compose V2"
      echo "   See DOCKER_COMPATIBILITY.md for details"
    else
      echo "❌ Docker Compose not found"
      echo "   Please install Docker Desktop or Docker Compose plugin"
    fi
    echo ""
    echo "Docker status:"
    if docker ps >/dev/null 2>&1; then
      echo "✅ Docker daemon is running"
    else
      echo "❌ Docker daemon is not running"
      echo "   Please start Docker Desktop"
    fi
    ;;
  *)
    echo "Employee Directory Management Script"
    echo ""
    echo "Usage: ./scripts.sh [command]"
    echo ""
    echo "Commands:"
    echo "  start    - Start production environment"
    echo "  dev      - Start development environment (includes MongoDB Express)"
    echo "  stop     - Stop all services"
    echo "  seed     - Seed database with sample data"
    echo "  logs     - Show logs from all services"
    echo "  clean    - Clean up Docker resources"
    echo "  reset    - Reset and rebuild everything"
    echo "  check    - Check Docker setup and compatibility"
    echo ""
    echo "Examples:"
    echo "  ./scripts.sh check   # Check Docker compatibility first"
    echo "  ./scripts.sh start   # Start production environment"
    echo "  ./scripts.sh dev     # Start development environment"
    echo "  ./scripts.sh seed    # Seed with sample data"
    ;;
esac
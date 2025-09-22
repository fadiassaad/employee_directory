# Docker Setup Guide

This document provides details about the Docker configuration for the Employee Directory project.

## 📁 File Structure

```
/employee_directory
├── docker-compose.yml         # Production environment
├── docker-compose.dev.yml     # Development environment
├── scripts.sh                 # Helper scripts
├── .env.example              # Environment variables template
├── .gitignore                # Git ignore rules
├── backend/
│   ├── Dockerfile            # Production backend image
│   ├── Dockerfile.dev        # Development backend image
│   ├── .dockerignore         # Docker ignore rules
│   └── uploads/.gitkeep      # Uploads directory placeholder
└── frontend/
    ├── Dockerfile            # Production frontend image
    ├── Dockerfile.dev        # Development frontend image
    └── .dockerignore         # Docker ignore rules
```

## 🐳 Docker Images

### Backend (NestJS)
**Production** (`backend/Dockerfile`):
- Multi-stage build for optimization
- Alpine Linux base (smaller image)
- Builds the application in production mode
- Runs `npm run start:prod`

**Development** (`backend/Dockerfile.dev`):
- Single-stage for faster builds
- Includes dev dependencies
- Volume mounts for hot reloading
- Runs `npm run start:dev`

### Frontend (Next.js)
**Production** (`frontend/Dockerfile`):
- Multi-stage build with Next.js standalone output
- Optimized for production deployment
- Smaller final image size
- Runs the built application

**Development** (`frontend/Dockerfile.dev`):
- Single-stage for development
- Volume mounts for hot reloading
- Runs `npm run dev`

## 🔗 Services Configuration

### MongoDB Service
```yaml
mongo:
  image: mongo:6
  ports: ["27017:27017"]
  volumes: [mongo_data:/data/db]
```

### Backend Service
```yaml
backend:
  build: ./backend
  ports: ["3001:3001"]
  environment:
    - MONGODB_URI=mongodb://mongo:27017/employee_directory
  depends_on: [mongo]
```

### Frontend Service
```yaml
frontend:
  build: ./frontend
  ports: ["3000:3000"]
  environment:
    - NEXT_PUBLIC_API_URL=http://localhost:3001
  depends_on: [backend]
```

## 🌐 Network Communication

### Container-to-Container
- Backend connects to MongoDB using hostname `mongo`
- Frontend connects to backend using internal Docker network
- All services are on the same Docker network

### External Access
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:3001`
- MongoDB: `mongodb://localhost:27017`

## 📦 Volume Management

### Persistent Storage
- `mongo_data`: MongoDB data persistence
- `./backend/uploads`: File uploads (shared with host)

### Development Volumes
- Source code mounting for hot reloading
- Node modules exclusion for performance

### MongoDB Express (Development Only)
- **URL**: http://localhost:8088
- **Username**: admin
- **Password**: admin123
- **Features**: Database browsing, collection management, document editing

## 🚀 Usage Commands

### Production
```bash
# Start all services
docker compose up --build

# Start in background
docker compose up -d --build

# Stop all services
docker compose down

# Stop and remove volumes
docker compose down -v
```

### Development
```bash
# Start development environment
docker compose -f docker-compose.dev.yml up --build

# Stop development environment
docker compose -f docker-compose.dev.yml down
```

### Helper Scripts
```bash
# Make script executable
chmod +x scripts.sh

# Use helper commands
./scripts.sh start    # Production
./scripts.sh dev      # Development
./scripts.sh seed     # Seed database
./scripts.sh logs     # View logs
./scripts.sh clean    # Clean up
./scripts.sh reset    # Reset everything
```

## 🔧 Environment Variables

### Production (.env)
```bash
MONGODB_URI=mongodb://mongo:27017/employee_directory
PORT=3001
FRONTEND_URL=http://frontend:3000
NODE_ENV=production
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Development (.env.dev)
```bash
MONGODB_URI=mongodb://mongo:27017/employee_directory
PORT=3001
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 🐛 Troubleshooting

### Common Issues

1. **Port conflicts**: Ensure ports 3000, 3001, and 27017 are available
2. **Volume permissions**: Check that uploads directory is writable
3. **Memory issues**: Increase Docker memory limit for large builds
4. **Network issues**: Restart Docker daemon if services can't communicate

### Debug Commands
```bash
# Check running containers
docker ps

# View service logs
docker compose logs [service-name]

# Execute commands in container
docker exec -it employee-directory-backend bash

# Inspect network
docker network ls
docker network inspect employee_directory_default
```

## 🔄 CI/CD Considerations

### Build Optimization
- Use .dockerignore to exclude unnecessary files
- Multi-stage builds for smaller production images
- Cache npm dependencies in separate layers

### Security
- Run containers as non-root users
- Use specific version tags (not `latest`)
- Scan images for vulnerabilities
- Use secrets management for production

### Scaling
```bash
# Scale backend service
docker compose up --scale backend=3

# Use load balancer (nginx) for multiple instances
# Add health checks for container orchestration
```

This Docker setup provides a complete development and production environment that can be easily deployed on any system with Docker support.
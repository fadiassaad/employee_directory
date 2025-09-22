# Employee Directory Project

A full-stack employee management application built with Next.js, NestJS, and MongoDB.

## 🚀 Quick Start with Docker

### Prerequisites
- Docker (with Docker Compose V2)
- Docker Desktop or Docker Engine 20.10+
- Windows 11 + WSL2 (recommended for Windows users)

### Run Everything (One Command!)
```bash
# Clone and navigate to project
cd employee_directory

# Check Docker setup (recommended first)
./scripts.sh check

# Start all services (production mode)
docker compose up --build

# OR use the helper script
./scripts.sh start
```

### Access the Application
- **Frontend** → http://localhost:3000
- **Backend API** → http://localhost:3001
- **MongoDB** → mongodb://localhost:27017/employee_directory
- **MongoDB Express** (dev mode only) → http://localhost:8088

### Seed Initial Data
```bash
# After services are running, seed the database
docker exec employee-directory-backend npm run seed

# OR use the helper script
./scripts.sh seed
```

### Helper Scripts
```bash
./scripts.sh check     # Check Docker compatibility (recommended first!)
./scripts.sh start     # Start production environment
./scripts.sh dev       # Start development environment
./scripts.sh stop      # Stop all services
./scripts.sh seed      # Seed database with sample data
./scripts.sh logs      # Show logs from all services
./scripts.sh clean     # Clean up Docker resources
./scripts.sh reset     # Reset and rebuild everything
```

## 🏗️ Project Structure

```
/employee_directory
├── frontend/              # Next.js React application
│   ├── src/
│   │   ├── app/          # App Router pages (SSR)
│   │   ├── components/   # Reusable UI components
│   │   │   ├── icons/    # SVG icon components
│   │   │   └── *.tsx     # Core components (Header, Forms, etc.)
│   │   ├── services/     # API services (hexagonal pattern)
│   │   │   ├── nestjs/   # NestJS implementation
│   │   │   ├── types.ts  # Service contracts
│   │   │   └── index.ts  # Service resolver
│   │   ├── hooks/        # React Query hooks
│   │   ├── types/        # TypeScript definitions
│   │   ├── lib/          # Utilities (API client, query setup)
│   │   ├── utils/        # Helper functions
│   │   └── constants/    # App constants
│   ├── Dockerfile
│   └── package.json
├── backend/               # NestJS API server
│   ├── src/
│   │   ├── entities/     # TypeORM entities
│   │   ├── employees/    # Employee module (controllers, services)
│   │   ├── countries/    # Countries module
│   │   ├── dto/          # Data transfer objects
│   │   ├── validators/   # Custom validators
│   │   ├── constants/    # App constants
│   │   └── seeds/        # Database seeding with external API
│   ├── uploads/          # File storage (employee pictures)
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml     # Container orchestration
├── scripts.sh            # Helper script for Docker operations
└── README.md             # This file
```

## 🌟 Features

### Frontend (Next.js)
- 📋 Employee listing with responsive card layout
- 🔍 Real-time search with debouncing (performance optimized)
- 🎛️ Advanced filtering (gender, country, city) with collapsible UI
- 📄 Smooth pagination with scroll-to-top
- 👁️ Employee detail view with image display
- ✏️ Add/Edit employee forms with real-time validation
- 🖼️ Image upload with drag-n-drop, size/format validation
- 📱 Fully responsive design (mobile-first)
- ⚡ Server-side rendering (SSR) with App Router
- 🎨 Custom SVG icons and modern UI components
- 🛡️ Error boundaries for robust error handling

### Backend (NestJS)
- 🔧 Complete REST API (CRUD operations)
- 📁 File upload handling with Sharp image processing
- 🔍 Advanced search and filtering capabilities
- 📄 Pagination support with configurable limits
- ✅ Comprehensive input validation with DTOs
- 🛡️ Rate limiting for API protection
- 🗄️ MongoDB with TypeORM for robust data management
- 🌱 Database seeding from randomuser.me API
- 🌍 Countries service with ISO country codes
- 📊 Optimized queries with proper indexing

### Database (MongoDB)
- 📊 Employee document storage
- 🔗 Optimized queries
- 💾 Persistent data with Docker volumes

## 🛠️ Development Setup

### With Docker (Recommended)

```bash
# Start development environment with MongoDB Express
./scripts.sh dev

# Access services:
# Frontend: http://localhost:3000
# Backend: http://localhost:3001
# MongoDB Express: http://localhost:8088
#   Username: admin
#   Password: admin123
```

### Without Docker

#### Quick Setup (Non-Docker)

**1. Start MongoDB (Docker container only):**
```bash
docker run -d --name employee-directory-mongo -p 27017:27017 -e MONGO_INITDB_DATABASE=employee_directory mongo:6
```

**2. Start Backend:**
```bash
cd backend
npm install
npm run start:dev
```

**3. Start Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**4. Seed Database (optional):**
```bash
cd backend
npm run seed
```

#### Detailed Setup

#### Backend
```bash
cd backend
npm install
npm run start:dev
# Runs on http://localhost:3001
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:3000
```

#### MongoDB Setup

**Option 1: Using Docker for MongoDB only (Recommended for non-Docker development)**
```bash
# Start MongoDB container
docker run -d \
  --name employee-directory-mongo \
  -p 27017:27017 \
  -e MONGO_INITDB_DATABASE=employee_directory \
  mongo:6

# Verify it's running
docker ps | grep mongo
```

**Option 2: Local MongoDB Installation**

**macOS (using Homebrew):**
```bash
# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community@6.0

# Start MongoDB service
brew services start mongodb/brew/mongodb-community@6.0

# Stop when done
brew services stop mongodb/brew/mongodb-community@6.0
```

**Ubuntu/Debian:**
```bash
# Import public key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Add repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Install
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start service
sudo systemctl start mongod
sudo systemctl enable mongod
```

**Windows:**
1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Run the installer with default settings
3. MongoDB will start automatically as a Windows service

**Verify MongoDB Connection:**
```bash
# Test connection (install mongo shell if needed)
mongosh mongodb://localhost:27017/employee_directory
```

### Environment Variables

#### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/employee_directory
PORT=3001
FRONTEND_URL=http://localhost:3000
```

#### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 🚨 Troubleshooting Non-Docker Setup

**MongoDB Connection Issues:**
```bash
# Check if MongoDB is running
docker ps | grep mongo
# OR for local installation
sudo systemctl status mongod

# Test MongoDB connection
mongosh mongodb://localhost:27017/employee_directory

# Check MongoDB logs
docker logs employee-directory-mongo
```

**Backend Issues:**
```bash
# Check if port 3001 is available
lsof -i :3001

# Backend won't start - check MongoDB connection
cd backend && npm run start:dev
# Look for "Connected to MongoDB" message
```

**Frontend Issues:**
```bash
# Check if backend is running
curl http://localhost:3001/employees

# Image optimization not working? Check next.config.ts
# Should use localhost:3001 for non-Docker setup
```

**Quick Reset:**
```bash
# Stop and remove MongoDB container
docker stop employee-directory-mongo
docker rm employee-directory-mongo

# Restart fresh
docker run -d --name employee-directory-mongo -p 27017:27017 -e MONGO_INITDB_DATABASE=employee_directory mongo:6
cd backend && npm run seed
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/employees` | List employees (with pagination/filters) |
| `GET` | `/employees/:id` | Get single employee |
| `POST` | `/employees` | Create new employee |
| `PUT` | `/employees/:id` | Update employee |
| `DELETE` | `/employees/:id` | Delete employee |

### Example API Usage
```bash
# Get employees with filters
GET /employees?page=1&limit=10&search=john&gender=male

# Create employee
POST /employees
Content-Type: multipart/form-data
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "gender": "male",
  "picture": [file]
}
```

## 🎯 Tech Stack

### Frontend
- **Framework**: Next.js 15.5.3 (App Router with Turbopack)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **State Management**: TanStack React Query 5.89.0
- **HTTP Client**: Axios 1.12.2

### Backend
- **Framework**: NestJS 10.0.0
- **Language**: TypeScript 5.1.3
- **Database**: MongoDB 5.8.0 with TypeORM 0.3.17
- **File Upload**: Multer 1.4.5-lts.1 with Sharp 0.34.4
- **Validation**: class-validator 0.14.0 & class-transformer 0.5.1
- **Rate Limiting**: @nestjs/throttler 6.4.0

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Database**: MongoDB 6
- **Runtime**: Node.js 20

## ⚠️ Code Challenge Scope & Tradeoffs

> **Important**: This is a **scoped code challenge** demonstrating full-stack development skills. Several production-ready features have been intentionally simplified to focus on core architecture and implementation quality.

**Key Scope Decisions:**
- 🔐 **No Authentication** - Open access for demo purposes
- 💾 **Local File Storage** - Simplified vs. cloud storage
- 🔍 **Basic Search** - Regex-based for small datasets
- 🧪 **No Tests** - Focus on implementation over testing
- ⚡ **Simple Pagination** - Skip-based vs. cursor-based

**What This Demonstrates:**
- Clean, maintainable code architecture
- Modern full-stack development patterns
- Production-ready code quality and structure
- Understanding of scaling considerations and alternatives

*See [Known Limitations](#-known-limitations--tradeoffs) for detailed analysis and production recommendations.*

## 🔧 Architecture Highlights

### Hexagonal Architecture (Frontend)
The frontend implements a hexagonal pattern for API services:
- `/services/types.ts` - Service interface contract
- `/services/nestjs/` - NestJS API implementation
- `/services/index.ts` - Service resolver

**Benefits**: API-agnostic, testable, scalable

### File Upload Strategy
**Current**: Local filesystem storage
- ✅ Simple implementation
- ❌ Not suitable for distributed deployments

**Production Recommendation**: Cloud storage (AWS S3, Google Cloud)
- ✅ Scalable and distributed
- ✅ CDN integration

## 🚧 Known Limitations & Tradeoffs

> **Note**: These are intentional scope limitations for this code challenge, with clear production alternatives outlined.

### 1. **File Storage Strategy**
**Current**: Local filesystem storage
- ✅ **Pros**: Simple implementation, zero external dependencies
- ❌ **Cons**: Scaling bottleneck, not suitable for distributed deployments
- 🔄 **Production**: Cloud storage (AWS S3, Google Cloud) with CDN integration

### 2. **Pagination Implementation**
**Current**: SKIP-based pagination (`page` + `limit`)
- ✅ **Pros**: Simple to implement and understand
- ❌ **Cons**: Performance degrades on later pages (especially with large datasets)
- 🔄 **Production**: Cursor-based pagination for better performance at scale

### 3. **Authentication & Security**
**Current**: No authentication system
- ✅ **Pros**: Simplified development for demonstration purposes
- ❌ **Cons**: Complete open access to all employee data
- 🔄 **Production**: JWT/OAuth authentication with role-based access control

### 4. **Search Implementation**
**Current**: Regex-based search across name/email/phone fields
- ✅ **Pros**:
  - Partial matching as users expect from the UI
  - Adequate performance for small datasets (hundreds of employees)
  - Input sanitization prevents injection attacks
- ❌ **Cons**: Won't scale to large datasets efficiently
- 🔄 **Production Alternatives**:
  - **Hybrid approach**: Text search for full-text + regex for partial matching
  - **Advanced search**: Elasticsearch/Solr for complex search requirements
  - **Database indexing**: Compound indexes for frequently searched fields

### 5. **Configuration Management**
**Current**: Database URLs in committed `.env` files
- ✅ **Pros**: Easier testing and onboarding for developers
- ❌ **Cons**: Not secure for production environments
- 🔄 **Production**: Environment-specific configuration with secrets management

### 6. **Testing Coverage**
**Current**: Zero automated tests
- ✅ **Pros**: Faster initial development
- ❌ **Cons**: High regression risk, no safety net for refactoring
- 🔄 **Production**: Comprehensive test suite (unit, integration, e2e)

### 7. **Caching Strategy**
**Current**: Basic React Query caching only
- ✅ **Pros**: Good client-side performance with smart invalidation
- ❌ **Cons**: No server-side caching, repeated database queries
- 🔄 **Production**: Redis caching layer, CDN for static assets

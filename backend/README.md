# Employee Directory Backend

A NestJS-based REST API for managing employee data with TypeORM and MongoDB.

## Tech Stack

- **Framework**: NestJS 10.0.0
- **Database**: MongoDB 5.8.0 with TypeORM 0.3.17
- **Language**: TypeScript 5.1.3
- **File Upload**: Multer 1.4.5-lts.1 with Sharp 0.34.4 for image processing
- **Validation**: class-validator 0.14.0 & class-transformer 0.5.1
- **Rate Limiting**: @nestjs/throttler 6.4.0
- **HTTP Client**: Axios 1.5.0 (for seeding from external API)

## Features

- Complete CRUD operations for employees with TypeORM
- File upload support with Sharp image processing (JPG/PNG, max 5MB)
- Advanced search and filtering capabilities across multiple fields
- Configurable pagination support with limits
- Comprehensive data validation with DTOs and custom validators
- Rate limiting for API protection (10 creates per minute)
- Countries service with ISO country code support
- Automated database seeding with randomuser.me API integration
- Static file serving for uploaded employee pictures
- Error handling with detailed validation messages

## Setup Instructions

### Prerequisites

- Node.js 18+
- MongoDB running locally or connection string

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Environment Setup** (optional):
   Create `.env` file with:
   ```
   MONGODB_URI=mongodb://localhost:27017/employee_directory
   PORT=3001
   FRONTEND_URL=http://localhost:3000
   ```

3. **Start MongoDB**:
   Make sure MongoDB is running on your system

4. **Run the application**:
   ```bash
   # Development mode
   npm run start:dev

   # Production mode
   npm run build
   npm run start:prod
   ```

5. **Seed initial data** (optional):
   ```bash
   npm run seed
   ```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/employees` | List employees with pagination/filters |
| `GET` | `/employees/:id` | Get single employee |
| `POST` | `/employees` | Create new employee (rate limited) |
| `PUT` | `/employees/:id` | Update employee |
| `DELETE` | `/employees/:id` | Delete employee |
| `GET` | `/countries` | Get list of supported countries |

### Query Parameters for GET /employees

- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10, max: 100)
- `search`: Search across firstName, lastName, email, phone fields
- `gender`: Filter by 'male' or 'female'
- `country`: Filter by country (ISO 3166-1 alpha-2 country code, e.g., 'US', 'CA')
- `city`: Filter by city name

### Example Requests

```bash
# Get all employees
GET /employees

# Get employees with pagination and filters
GET /employees?page=1&limit=20&search=john&gender=male

# Create employee with picture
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

## Employee Model

```typescript
{
  id: string;
  gender: 'male' | 'female';
  title?: 'Mr' | 'Mrs' | 'Ms' | 'Miss';
  firstName: string;
  lastName: string;
  city?: string;
  country?: string; // ISO 3166 country code
  email: string;
  dob?: Date;
  phone?: string;
  picture?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

## File Upload

- **Supported formats**: JPG, JPEG, PNG
- **Max file size**: 5MB
- **Storage**: Local filesystem (`/uploads/employees/`)
- **Access**: Served at `/uploads/employees/{filename}`

## Known Limitations

### File Storage Trade-offs

**Current Implementation**: Local filesystem storage
- ✅ **Pros**: Simple, no external dependencies
- ❌ **Cons**: Not suitable for distributed/multi-server deployments

**Recommended for Production**: Cloud storage (AWS S3, Google Cloud Storage)
- ✅ **Pros**: Scalable, distributed, backup/CDN support
- ✅ **Pros**: Signed URLs for security
- ❌ **Cons**: Additional complexity and cost

## Development

```bash
# Run development server (with hot reload)
npm run start:dev

# Build for production
npm run build

# Start production server
npm run start:prod

# Run tests
npm run test

# Run e2e tests
npm run test:e2e

# Lint code
npm run lint

# Format code
npm run format

# Seed database (development)
npm run seed

# Seed database (production)
npm run seed:prod
```

## Architecture Notes

- **Modular Design**: Clear separation with dedicated modules (employees, countries)
- **DTOs**: Comprehensive request/response validation and transformation
- **Repository Pattern**: TypeORM with MongoDB for robust data persistence
- **Custom Validators**: ISO country code validation and other business rules
- **Error Handling**: Global exception filters with detailed validation messages
- **Rate Limiting**: Throttle decorator for API protection
- **Static File Serving**: Configured middleware for uploaded images
- **CORS**: Properly configured for frontend integration
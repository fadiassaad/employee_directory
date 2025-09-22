# Employee Directory Frontend

A modern React application built with Next.js for managing employee data with search, filtering, and CRUD operations.

## Tech Stack

- **Framework**: Next.js 15.5.3 with App Router (Turbopack)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **State Management**: TanStack React Query 5.89.0
- **HTTP Client**: Axios 1.12.2
- **Image Optimization**: Next.js Image component with Sharp

## Features

- 📋 Employee listing with responsive cards layout
- 🔍 Real-time search with debouncing (performance optimized)
- 🎛️ Advanced filtering (gender, country, city) with collapsible UI
- 📄 Smooth pagination with scroll-to-top navigation
- 👁️ Detailed employee view with image gallery
- ✏️ Add/Edit employee forms with real-time validation
- 🖼️ Drag-n-drop image upload with size/format validation
- 📱 Fully responsive design (mobile-first approach)
- ⚡ Server-side rendering (SSR) with App Router
- 🎨 Custom SVG icons and modern UI components
- 🛡️ Error boundaries for robust error handling

## Setup Instructions

### Prerequisites

- Node.js 18+
- Backend API running on port 3001

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Environment Setup** (optional):
   Create `.env.local` file with:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:3001
   ```

3. **Run the application**:
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm run build
   npm run start
   ```

4. **Access the application**:
   Open [http://localhost:3000](http://localhost:3000)

## Pages & Routes

| Route | Description |
|-------|-------------|
| `/` | Redirects to `/employees` |
| `/employees` | Employee list with search/filters |
| `/employees/new` | Add new employee form |
| `/employees/[id]` | Employee detail view |
| `/employees/[id]/edit` | Edit employee form |

## Architecture

### Hexagonal Pattern for API Services

The application implements a hexagonal architecture pattern for API abstraction:

```
/src/services/
├── types.ts           # Service interface contract
├── nestjs/            # NestJS API implementation
│   └── employeeService.ts
└── index.ts           # Service resolver (exports current provider)
```

**Benefits**:
- 🔄 **API Agnostic**: Easy to switch between different backends
- 🧪 **Testable**: Mock services for testing
- 🔗 **Consistent**: Single interface for all API operations
- 🚀 **Scalable**: Add new providers without changing business logic

### State Management

- **React Query**: Server state management with caching
- **No External State Libraries**: Follows Next.js recommendations
- **Local State**: React hooks for UI state

### Component Structure

```
/src/components/
├── Header.tsx              # Main navigation with responsive design
├── SearchAndFilters.tsx    # Search bar + collapsible filter controls
├── EmployeeCard.tsx        # Employee list item with hover effects
├── EmployeeForm.tsx        # Reusable form with validation
├── Pagination.tsx          # Pagination with smooth navigation
├── ErrorBoundary.tsx       # Error handling component
├── QueryProvider.tsx       # React Query setup
└── icons/                  # Custom SVG icon components
    ├── ArrowLeftIcon.tsx
    ├── LocationIcon.tsx
    ├── FilterIcon.tsx
    └── [other icons]
```

## Key Features

### Search & Filtering

- **Debounced Search**: Optimized performance with React deferred values
- **Multiple Filters**: Gender, country, city with smart defaults
- **Real-time Updates**: Immediate UI response with loading states
- **Collapsible UI**: Clean filter toggle interface
- **URL State**: Filters persist in query parameters (future enhancement)

### Form Validation

- **Client-side Validation**: Real-time error feedback
- **File Upload Validation**: Size/type restrictions
- **TypeScript Types**: Compile-time type safety
- **Error Handling**: User-friendly error messages

### Image Handling

- **Next.js Image**: Automatic optimization and resizing
- **Lazy Loading**: Performance optimization
- **Fallback Support**: Default avatar for missing images
- **Format Support**: JPG, PNG with size limits

## Performance Optimizations

- ⚡ **SSR**: Server-side rendering for faster initial loads
- 🚀 **Turbopack**: Next.js 15 development performance boost
- 🖼️ **Image Optimization**: Next.js automatic image processing with Sharp
- 🎯 **Debounced Search**: Reduced API calls with React deferred values
- 💾 **Query Caching**: React Query intelligent caching and background updates
- 📦 **Code Splitting**: Automatic route-based splitting
- 🔄 **Smooth Transitions**: CSS-based animations without external libraries

## Development

```bash
# Run development server (with Turbopack)
npm run dev

# Build for production (with Turbopack)
npm run build

# Start production server
npm run start

# Lint code
npm run lint
```

## Known Limitations

### Image Storage Integration

**Current Implementation**: Displays images from backend filesystem
- ✅ **Pros**: Simple integration with backend
- ❌ **Cons**: Dependent on backend file storage decisions

**Future Enhancement**: Direct cloud storage integration
- ✅ **Pros**: Independent image handling
- ✅ **Pros**: Better performance with CDN
- ❌ **Cons**: Additional complexity

### State Management

**Current Approach**: React Query + local state
- ✅ **Pros**: Follows Next.js recommendations
- ✅ **Pros**: Excellent server state management
- ❌ **Cons**: Limited complex client state scenarios

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Follow TypeScript strict mode
2. Use Tailwind for styling
3. Maintain component composition patterns
4. Write meaningful commit messages
5. Ensure responsive design principles

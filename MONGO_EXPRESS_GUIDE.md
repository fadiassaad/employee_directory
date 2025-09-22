# MongoDB Express Development Guide

MongoDB Express provides a web-based admin interface for MongoDB during development.

## 🚀 Quick Access

When running in **development mode only**:
```bash
./scripts.sh dev
```

**Access MongoDB Express**:
- **URL**: http://localhost:8081
- **Username**: `admin`
- **Password**: `admin123`

## 🛠️ Features Available

### Database Management
- 📊 **View Databases**: Browse all databases
- 📋 **Collection Management**: Create, view, delete collections
- 📄 **Document Operations**: Add, edit, delete documents
- 🔍 **Query Interface**: Run MongoDB queries directly

### Employee Directory Specific

#### Viewing Employee Data
1. Navigate to `employee_directory` database
2. Click on `employees` collection
3. Browse all employee documents
4. View/edit individual employee records

#### Data Operations
- ✅ **Add Test Data**: Manually add employee records
- ✅ **Verify Seeding**: Check if seed script worked correctly
- ✅ **Debug Issues**: Inspect data structure and values
- ✅ **Clean Database**: Delete test data when needed

## 💡 Development Workflow

### After Starting Dev Environment
```bash
# 1. Start development
./scripts.sh dev

# 2. Seed database
./scripts.sh seed

# 3. Open MongoDB Express
# http://localhost:8081

# 4. Navigate to employee_directory > employees
# 5. Verify your data is there
```

### Common Tasks

#### Check Seeded Data
1. Go to http://localhost:8081
2. Click on `employee_directory` database
3. Click on `employees` collection
4. You should see ~50 employee records

#### Debug API Issues
1. Make API calls from frontend
2. Check if data is correctly stored in MongoDB Express
3. Verify document structure matches your TypeScript types

#### Manual Testing
1. Add test employees via MongoDB Express
2. Check if they appear in your frontend
3. Test CRUD operations

### Screenshots of Typical Views

#### Database List
- You'll see `employee_directory` database
- Shows collection count and size

#### Employee Collection
- Lists all employee documents
- Shows ObjectId, firstName, lastName, etc.
- Click any document to view/edit

#### Document Editor
- JSON-style editor
- Add/remove fields
- Validate data format

## 🔧 Configuration Details

### Environment Variables (in docker-compose.dev.yml)
```yaml
mongo-express:
  environment:
    - ME_CONFIG_MONGODB_SERVER=mongo          # Connect to mongo service
    - ME_CONFIG_MONGODB_PORT=27017           # Default MongoDB port
    - ME_CONFIG_MONGODB_ENABLE_ADMIN=true    # Enable admin features
    - ME_CONFIG_BASICAUTH_USERNAME=admin     # Web interface username
    - ME_CONFIG_BASICAUTH_PASSWORD=admin123  # Web interface password
```

### Security Note
- **Development Only**: MongoDB Express is not included in production
- **Basic Auth**: Simple username/password protection
- **Local Access**: Only accessible via localhost

## 🚫 Production Considerations

MongoDB Express is **intentionally excluded** from production because:
- ❌ **Security Risk**: Web-based database access
- ❌ **Performance**: Additional resource usage
- ❌ **Unnecessary**: Production databases should be managed via proper tools

For production MongoDB management:
- ✅ Use MongoDB Compass (desktop app)
- ✅ Use cloud provider tools (Atlas, etc.)
- ✅ Use command-line mongo shell
- ✅ Use monitoring/logging services

## 🎯 Benefits for Development

1. **Visual Data Inspection**: See exactly what's in your database
2. **Quick Testing**: Manually add/modify test data
3. **Debugging Aid**: Verify API operations worked correctly
4. **Learning Tool**: Understand MongoDB document structure
5. **No Setup Required**: Automatically included in dev environment

This makes your development workflow much more efficient when working with MongoDB! 🎉
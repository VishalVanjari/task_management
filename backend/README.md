# Task Management API (Backend)

A task management REST API built with Node.js, Express, and PostgreSQL.

## Project Structure

This is the backend API server for the Task Management System.

## Features

- User authentication with JWT
- Task CRUD operations
- Input validation
- Password hashing
- PostgreSQL database
- Error handling
- Pagination
- Search and filtering

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **ORM**: Sequelize
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Joi
- **Security**: bcryptjs, helmet, express-rate-limit
- **Environment**: dotenv

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-management-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env
   ```
   
   Update the `.env` file with your database credentials:
   ```env
   NODE_ENV=development
   PORT=3000
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=task_management
   DB_USER=postgres
   DB_PASSWORD=your_password
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRES_IN=7d
   ```

4. **Database Setup**
   ```bash
   # Create PostgreSQL database
   createdb task_management
   ```

5. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication

#### Register User
```http
POST /api/v1/users/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```http
POST /api/v1/users/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get User Profile
```http
GET /api/v1/users/profile
Authorization: Bearer <jwt_token>
```

### Tasks

#### Create Task
```http
POST /api/v1/tasks
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "title": "Complete project documentation",
  "description": "Write comprehensive API documentation",
  "status": "pending"
}
```

#### Get All Tasks
```http
GET /api/v1/tasks?page=1&limit=10&status=pending&search=documentation
Authorization: Bearer <jwt_token>
```

#### Get Task by ID
```http
GET /api/v1/tasks/1
Authorization: Bearer <jwt_token>
```

#### Update Task
```http
PUT /api/v1/tasks/1
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "title": "Updated task title",
  "status": "in_progress"
}
```

#### Delete Task
```http
DELETE /api/v1/tasks/1
Authorization: Bearer <jwt_token>
```


## Query Parameters

### Task Listing
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10, max: 100)
- `status`: Filter by status (`pending`, `in_progress`, `done`)
- `search`: Search in title and description

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [
    {
      "field": "email",
      "message": "Email is required"
    }
  ]
}
```

## Database Schema

### Users Table
- `id`: Primary key (auto increment)
- `name`: User's full name (varchar, not null)
- `email`: User's email (varchar, unique, not null)
- `password`: Hashed password (varchar, not null)
- `created_at`: Timestamp
- `updated_at`: Timestamp

### Tasks Table
- `id`: Primary key (auto increment)
- `user_id`: Foreign key to users table
- `title`: Task title (varchar, not null, unique per user)
- `description`: Task description (text, nullable)
- `status`: Task status (enum: pending, in_progress, done)
- `created_at`: Timestamp
- `updated_at`: Timestamp

## Validation Rules

### User Registration/Login
- **Name**: 2-50 characters, required
- **Email**: Valid email format, required
- **Password**: Minimum 6 characters, required

### Task Creation/Update
- **Title**: 1-255 characters, required, unique per user
- **Description**: Optional text field
- **Status**: Must be one of: `pending`, `in_progress`, `done`

## Security Features

- Password hashing using bcryptjs
- JWT token authentication
- Rate limiting (100 requests per 15 minutes)
- Security headers using helmet
- Input validation and sanitization
- CORS enabled

## Error Handling

The API returns appropriate HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `404`: Not Found
- `409`: Conflict
- `500`: Internal Server Error

## Development

### Available Scripts
- `npm start`: Start production server
- `npm run dev`: Start development server with nodemon
- `npm test`: Run tests

### Project Structure
```
src/
├── config/          # Database and app configuration
├── controllers/     # Route controllers
├── middleware/      # Custom middleware
├── models/          # Sequelize models
├── routes/          # API routes
└── utils/           # Utility functions
```

## Testing

Run the test suite:
```bash
npm test
```

## Deployment

### Environment Variables for Production
```env
NODE_ENV=production
PORT=3000
DB_HOST=your_production_db_host
DB_PORT=5432
DB_NAME=your_production_db_name
DB_USER=your_production_db_user
DB_PASSWORD=your_production_db_password
JWT_SECRET=your_strong_production_jwt_secret
JWT_EXPIRES_IN=7d
```

### Heroku Deployment
1. Create a Heroku app
2. Add PostgreSQL addon
3. Set environment variables
4. Deploy using Git

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.

# Task Management System

A full-stack task management application with React frontend and Node.js backend.

## Project Structure

```
Task_management/
├── backend/          # Node.js API server
├── frontend/         # React application
└── README.md         # This file
```

## Quick Start

### Option 1: Start Both Servers (Recommended)
```bash
npm run dev
```
This will start both backend and frontend servers.

### Option 2: Start Servers Separately

#### Backend Setup
```bash
cd backend
npm install
npm run dev
```
Backend runs on: http://localhost:3000

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on: http://localhost:5173

### Install All Dependencies
```bash
npm run install-all
```

## Features

- User authentication (register/login)
- Task management (CRUD operations)
- Search and filter tasks
- Responsive design
- Real-time updates

## Technology Stack

### Backend
- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- JWT Authentication

### Frontend
- React
- React Router
- Axios
- CSS3

## API Documentation

See `backend/README.md` for detailed API documentation.

## Development

1. Start the backend server first
2. Then start the frontend development server
3. Open http://localhost:5173 in your browser



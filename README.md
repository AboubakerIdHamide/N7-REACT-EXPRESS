# User Management System

A full-stack CRUD application for managing users, built with React, Express.js, and SQLite.

## Features

- **Create** new users with name and email
- **Read** and display all users in a table
- **Update** existing user information
- **Delete** users with confirmation
- Success/error notifications
- Persistent storage with SQLite database

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for development and building
- CSS3 for styling

### Backend
- Express.js with TypeScript
- SQLite3 with better-sqlite3
- RESTful API design

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── db/
│   │   │   └── database.ts    # Database initialization
│   │   ├── data/
│   │   │   └── users.ts       # User CRUD operations
│   │   ├── routes/
│   │   │   └── users.ts       # API routes
│   │   ├── types/
│   │   │   └── user.ts        # TypeScript types
│   │   └── index.ts           # Server entry point
│   ├── users.db               # SQLite database (auto-generated)
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── UserForm.tsx   # Create/Edit form
    │   │   └── UserList.tsx   # User table
    │   ├── services/
    │   │   └── api.ts         # API client
    │   ├── types/
    │   │   └── user.ts        # TypeScript types
    │   ├── App.tsx            # Main app component
    │   └── App.css            # Styles
    └── package.json
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install backend dependencies:
```bash
cd backend
npm install
```

2. Install frontend dependencies:
```bash
cd frontend
npm install
```

### Running the Application

1. Start the backend server (from backend directory):
```bash
npm run dev
```
Backend will run on http://localhost:3001

2. Start the frontend dev server (from frontend directory):
```bash
npm run dev
```
Frontend will run on http://localhost:5173

3. Open your browser and navigate to http://localhost:5173

## API Endpoints

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Usage

### Creating a User
1. Fill in the name and email fields in the form
2. Click "Create User"
3. The new user appears in the table

### Updating a User
1. Click the "Edit" button on a user row
2. Modify the name or email in the form
3. Click "Update User" to save changes
4. Or click "Cancel" to discard changes

### Deleting a User
1. Click the "Delete" button on a user row
2. Confirm the deletion in the dialog
3. The user is removed from the table

## Development

### Backend
The backend uses ts-node for development with hot-reload support.

### Frontend
The frontend uses Vite with React Fast Refresh for instant HMR.

## Building for Production

### Backend
```bash
cd backend
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
```
The build output will be in the `dist` directory.

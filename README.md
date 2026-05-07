# Team Task Manager

A full-stack web application for managing team projects and tasks with role-based access control.

## Features

- User authentication (signup/login)
- Role-based access control (Admin/Member)
- Project creation and management
- Task assignment and tracking
- Dashboard with project and task analytics
- Responsive UI with modern design

## Tech Stack

### Frontend
- React.js with Vite
- Tailwind CSS for styling
- React Router for navigation
- Axios for API calls
- React Hook Form + Zod for validation
- React Query for state management

### Backend
- Node.js + Express.js
- JWT for authentication
- bcrypt for password hashing
- Prisma ORM with PostgreSQL
- RESTful APIs
- MVC architecture

### Database
- PostgreSQL
- Prisma ORM

## Installation

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL database

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd team-task-manager
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env  # Update with your database URL and JWT secret
   npx prisma generate
   npx prisma db push
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Environment Variables**

   **Backend (.env)**
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/teamtaskmanager"
   JWT_SECRET="your-secret-key"
   CLIENT_URL="http://localhost:5173"
   PORT=5000
   ```

   **Frontend (.env)**
   ```
   VITE_API_URL="http://localhost:5000/api"
   ```

5. **Local Development URLs**

   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000/api`

## Usage

1. Sign up as a new user
2. Log in to access the dashboard
3. Create projects (Admin only)
4. Add team members to projects
5. Create and assign tasks
6. Track task progress on the dashboard

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user info

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create project (Admin)
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project (Admin)
- `POST /api/projects/:id/members` - Add member to project

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `GET /api/tasks/:id` - Get task details
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/status` - Update task status

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user details

## Deployment

### Backend (Railway)
1. Connect your GitHub repository to Railway
2. Set environment variables in Railway dashboard
3. Deploy

### Database (Railway PostgreSQL)
1. Create a PostgreSQL database on Railway
2. Update DATABASE_URL in backend environment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set VITE_API_URL to your deployed backend URL
3. Deploy

## Project Structure

```
team-task-manager/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── prisma/
│   │   └── app.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the MIT License.
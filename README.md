# To-Do List Application with JWT Authentication

**Author: Sushant Basnet**

This is a full-stack To-Do List application made using React, Node.js, Express.js, and MongoDB. Users can create an account, log in, and manage their personal tasks securely.

## Features

### User Authentication
- User registration and login.
- Password encryption using bcrypt.
- JWT-based authentication.
- Protected dashboard.
- Each user can manage their own tasks.

### Task Management
- Add new tasks.
- View all personal tasks.
- Edit existing tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Filter tasks by status.

### User Interface
- Responsive React design.
- Login and signup pages.
- Loading indicators.
- Error messages.

## Technologies Used

- **Frontend:** React, Vite, Axios, React Router, CSS.
- **Backend:** Node.js, Express.js, MongoDB, Mongoose.
- **Authentication:** JWT and bcryptjs.
- **Tools:** Visual Studio Code, Postman, MongoDB Atlas, Git, GitHub.

## Project Structure

```text
todo-rest-api/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── .gitignore
├── README.md
└── To-Do REST API.postman_collection.json
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sushantbasnet-40/To-Do-List.git
cd To-Do-List
```

### 2. Backend Setup

Open the backend folder and install the required packages:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add your settings:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=1d
```

Start the backend server:

```bash
npm run dev
```

The backend will run at `http://localhost:5000`.

### 3. Frontend Setup

Open another terminal and run:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in the terminal, usually `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/signup | Register a new user |
| POST | /api/auth/login | Log in |
| GET | /api/tasks | Get all personal tasks |
| POST | /api/tasks | Create a new task |
| GET | /api/tasks/:id | Get one task |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

Task routes require a valid JWT token in the Authorization header.

## Database Configuration

This project uses MongoDB Atlas to store user and task information. Add your MongoDB connection string to the backend `.env` file and allow your development IP address in MongoDB Atlas.

## Security

- Passwords are hashed before being saved.
- JWT authentication protects task routes.
- Users can only access their own tasks.
- Secret environment variables are not uploaded to GitHub.
- JWT tokens are stored in React memory instead of local storage.

## Author

**Sushant Basnet**

International American University

CSE220 – Principles of Software Engineering

## GitHub Repository

https://github.com/sushantbasnet-40/To-Do-List

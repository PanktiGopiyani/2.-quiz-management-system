# Quiz Management System

A full-stack web application designed to create, manage, attempt, and evaluate online quizzes.

## Project Overview

The Quiz Management System provides a platform where administrators can manage quizzes and questions, while students can register, log in, attempt quizzes, and view their scores.

The application is built using React.js, Node.js, Express.js, and MongoDB.

## Features

### Admin Features
- Admin login and authentication.
- Create and manage quizzes.
- Add and manage quiz questions.
- Manage quiz content.

### Student Features
- Student registration and login.
- View available quizzes.
- Attempt quizzes.
- Submit answers.
- View scores and results.

### Security Features
- JWT-based authentication.
- Password hashing.
- Protected routes.
- Role-based access control.

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcrypt |
| API Requests | Axios |
| Version Control | Git, GitHub |

## Project Structure

```text
quiz-management-backend/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server.js
├── package.json
├── .env
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- Git
- MongoDB Atlas account

### 1. Clone the Repository

```bash
git clone https://github.com/PanktiGopiyani/2.-quiz-management-system.git
cd 2.-quiz-management-system
```

### 2. Backend Setup

Install dependencies:

```bash
npm install
```

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
node server.js
```

### 3. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite, usually:

`http://localhost:5173`

## Database

MongoDB Atlas is used as the cloud database for storing application data.

## Author

**Pankti Gopiyani**

GitHub: [PanktiGopiyani](https://github.com/PanktiGopiyani)

## GitHub Repository

[Quiz Management System](https://github.com/PanktiGopiyani/2.-quiz-management-system)

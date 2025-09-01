## user authentication system

## Objective
Build a robust and secure user authentication system from scratch. This project demonstrates a full-stack implementation with **Node.js/Express + MongoDB** (backend) and **React** (frontend).

## folders
project-folder/
├── backend/ # Express + MongoDB server
│ ├── controllers/ # authcontroller.js
│ ├── middleware/ # authmiddleware.js
│ ├── models/ # user.js
│ ├── routes/ # user routes
│ ├── index.js # entry point
│ ├── .env # environment variables
│ └── package.json
│
├── frontend/ # React app
│ ├── src/
│ │ ├── components/ # Login, Register, Dashboard, Navbar
│ │ ├── context/ # Auth context
│ │ └── App.jsx
│ ├── .env
│ └── package.json


---

## Backend (Node.js + Express + MongoDB)
  ## Database Schema
## User schema includes:
- `username` (String, unique)
- `email` (String, unique, required)
- `password` (String, required, hashed using **bcrypt**)

## Authentication Flow
- **Register** → `POST /api/auth/register`
- **Login** → `POST /api/auth/login` → returns **JWT**
- **Protected Route** → `GET /api/protected` (requires valid JWT)

## Middleware
--Custom authentication middleware validates JWT tokens before allowing access to protected routes.

## Environment Variables (`.env`)

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

 ## Run Backend

--cd backend
--npm install
--node index.js


## Frontend (React)

## Components

Login Form ---(Login.jsx + login.css)

Register Form ---(Register.jsx + register.css)

Dashboard ---(Dashboard.jsx → visible only after login)

Navbar--- (Navbar.jsx → changes based on login/logout)


## State Management

React Context stores authentication status and JWT.

JWT is stored securely in localStorage.

## Run Frontend
--cd frontend
--npm install
--npm run dev


## Features

--User registration with password hashing

--Secure login with JWT authentication

--Protected routes using middleware

--Auth-based UI (Login/Logout)

--Environment variable support with .env

 ## Screenshots / Output

**Home**
![Home](./screenshots/home.jpg)

**Login Page**
![Login Page](./screenshots/login.jpg)

 **loginsuccesss**
![loginsuccess](./screenshots/loginsuccess.jpg)

**token**
![token](./screenshots/token.jpg)

**logout**
![logout](./screenshots/logout.jpg)

**Dashboard** (Protected Route)
![Dashboard](./screenshots/dashboard.jpg)

**MongoDB Database** (User Stored with Hashed Password)
![MongoDB](./screenshots/mongodb.jpg)


**urlchecking**
![urlchecking](./screenshots/urlchecking.jpg)




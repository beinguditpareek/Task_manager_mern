# 📝 Task Management System (MERN Stack)

## 🚀 Project Overview

This is a full-stack Task Management System built using the MERN stack (MongoDB, Express.js, React.js, Node.js).
It allows users to register, login, and manage their tasks with filtering, searching, and sorting features.

---

## ✨ Features

### 🔐 Authentication

* User Registration
* User Login
* JWT-based authentication (cookie-based)
* Password hashing using bcrypt
* Protected routes

### 📋 Task Management

* Create Task
* View Tasks
* Update Task
* Delete Task

### 🎯 Functional Features

* Filter tasks by status
* Filter tasks by priority
* Search tasks by title
* Sort tasks (latest & priority-based)

---

## 🛠️ Tech Stack

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)

### Frontend

* React.js (Hooks)
* Fetch API
* React Router DOM

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/task-manager-mern.git
cd task-manager-mern
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm run dev
```

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🌐 API Endpoints

### Auth

* POST `/signup` → Register user
* POST `/login` → Login user
* GET `/logout` → Logout user

### Tasks

* GET `/task/all` → Get all tasks
* POST `/task/create` → Create task
* PUT `/task/update/:id` → Update task
* DELETE `/task/delete/:id` → Delete task

---

## 🔐 Environment Variables

Create `.env` file in backend:

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

---

## 📌 Notes

* Make sure MongoDB is running
* Backend runs on port 5000
* Frontend runs on port 5173

---

## 👨‍💻 Author

Developed by Udit Pareek

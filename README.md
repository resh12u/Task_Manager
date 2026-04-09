# Task Manager App

## 📌 Overview

This is a simple full-stack Task Manager application that allows users to create, view, update, and delete tasks.
The project demonstrates core frontend and backend concepts including API integration, state management, and basic validation.

---

## 🚀 Features

* Add a new task
* View all tasks
* Mark task as completed
* Edit task title
* Delete a task
* Loading and error handling

---

## 🛠 Tech Stack

### Frontend

* React (JavaScript)
* Fetch API

### Backend

* Node.js
* Express.js

### Storage

* In-memory data (array)

---

## 📂 Project Structure

```
task-manager/
│
├── backend/
│   └── server.js
│
├── frontend/
│   └── src/
│       └── App.js
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```
git clone <your-repo-link>
cd task-manager
```

---

### 2️⃣ Run Backend

```
cd backend
npm install
node server.js
```

Server will run at:

```
http://localhost:5000
```

---

### 3️⃣ Run Frontend

Open a new terminal:

```
cd frontend
npm install
npm start
```

Frontend will run at:

```
http://localhost:3000
```

---

## 🔗 API Endpoints

| Method | Endpoint         | Description       |
| ------ | ---------------- | ----------------- |
| GET    | /tasks           | Get all tasks     |
| POST   | /tasks           | Create new task   |
| PATCH  | /tasks/:id       | Toggle completion |
| PATCH  | /tasks/:id/title | Update title      |
| DELETE | /tasks/:id       | Delete task       |

---

## ⚠️ Assumptions & Decisions

* No database used (in-memory storage for simplicity)
* Minimal UI design as focus is on functionality
* Each task has a unique ID generated using timestamp

---

## 🧠 What This Project Demonstrates

* REST API design
* Frontend-backend integration
* State management using React hooks
* Basic validation and error handling
* Clean and readable code structure

---

## 📌 Future Improvements

* Persist data using a database (MongoDB)
* Add authentication (login/signup)
* Improve UI/UX design
* Add filtering (completed/incomplete tasks)
* Add unit tests

---

## ✅ Status

✔ Core requirements completed
✔ Bonus feature: Update task title implemented

---

## 👨‍💻 Author

Rishav

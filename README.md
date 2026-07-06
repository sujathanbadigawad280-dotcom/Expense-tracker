# 💰 Expense Tracker

A beginner-friendly full-stack **Expense Tracker** application built with **React (Vite)**, **Node.js**, **Express**, and **SQLite (better-sqlite3)**. It allows users to record daily expenses, filter them, view monthly summaries, and manage expense records through a simple and responsive interface.

---

## 📌 Features

* ➕ Add new expenses
* 📋 View all expenses
* 🗂️ Filter expenses by category
* 📅 Filter monthly expense data
* 📊 Monthly summary with category-wise spending bars
* 🗑️ Delete expenses
* 📄 Pagination support
* 💾 SQLite database for persistent storage
* 🔄 REST API using Express
* ⚛️ React frontend with Hooks

---

## 🛠️ Technologies Used

### Frontend

* React
* Vite
* JavaScript (JSX)
* CSS

### Backend

* Node.js
* Express
* CORS
* better-sqlite3

### Database

* SQLite (`data.db`)

---

## 📁 Project Structure

```text
project/
│
├── backend/
│   ├── index.js
│   ├── package.json
│   └── data.db (created automatically)
│
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    └── package.json
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <project-folder>
```

---

### 2. Install Dependencies

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd frontend
npm install
```

---

## ▶️ Run the Application

### Start Backend Server

```bash
cd backend
node index.js
```

Server runs on:

```text
http://localhost:5000
```

---

### Start Frontend

```bash
cd frontend
npm run dev
```

Vite will display a local development URL similar to:

```text
http://localhost:5173
```

---

## 🗄️ Database

The application automatically creates a SQLite database named:

```text
data.db
```

It also creates the following table if it does not already exist:

```text
expenses
```

### Table Columns

| Column     | Type                              |
| ---------- | --------------------------------- |
| id         | INTEGER PRIMARY KEY AUTOINCREMENT |
| title      | TEXT                              |
| amount     | REAL                              |
| category   | TEXT                              |
| date       | TEXT                              |
| created_at | TEXT                              |

---

## 📡 API Endpoints

### Add Expense

```http
POST /expenses
```

Creates a new expense.

---

### Get Expenses

```http
GET /expenses
```

Supports:

* Pagination
* Category filter
* Month filter

Example:

```http
GET /expenses?page=1&limit=10
```

---

### Monthly Summary

```http
GET /expenses/summary
```

Returns category-wise monthly spending totals.

Example:

```http
GET /expenses/summary?month=2026-07
```

---

### Update Expense

```http
PUT /expenses/:id
```

Updates an existing expense.

---

### Delete Expense

```http
DELETE /expenses/:id
```

Deletes an expense by ID.

---

## 📊 Available Categories

* Food
* Transport
* Bills
* Entertainment
* Other

---

## ✨ Application Workflow

1. User enters expense details.
2. React sends the data to the Express backend.
3. Express validates the request.
4. Expense is stored in SQLite.
5. Frontend refreshes the expense list.
6. Monthly summary is recalculated automatically.
7. Users can filter, paginate, update, or delete expenses.

---

## 🎯 Learning Objectives

This project demonstrates:

* React Hooks (`useState`, `useEffect`)
* REST API development with Express
* CRUD operations
* SQLite database integration
* Form handling and validation
* Pagination
* Data filtering
* Monthly data aggregation
* Client-server communication using Fetch API
* Responsive CSS layout

---

## 📸 Future Improvements

* Edit expenses from the UI
* Search expenses
* Export reports to PDF or CSV
* User authentication
* Dark mode
* Charts using Chart.js
* Budget tracking
* Expense analytics dashboard

---

## 👨‍💻 Author

Developed as a beginner-friendly full-stack project using:

* React
* Vite
* Node.js
* Express
* SQLite
* better-sqlite3

---

## 📄 License

This project is intended for educational and learning purposes. Feel free to modify and extend it for your own projects.

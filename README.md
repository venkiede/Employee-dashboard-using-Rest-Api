# Employee Management App — MERN Stack

A full-stack Employee Management System built with MongoDB, Express, React (Vite), and Node.js.

## Project Structure

```
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   └── employeeController.js  # Route logic
│   ├── models/
│   │   └── Employee.js         # Mongoose schema
│   ├── routes/
│   │   └── employeeRoutes.js   # API routes
│   ├── .env                    # ⚠️ Set your MONGO_URI here
│   ├── server.js               # Express entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── Layout.jsx      # Sidebar + Outlet wrapper
    │   ├── pages/
    │   │   ├── Login.jsx       # Login form
    │   │   ├── Dashboard.jsx   # Overview stats
    │   │   ├── AddEmployee.jsx # Add employee form
    │   │   ├── ViewEmployees.jsx # Employees table
    │   │   └── MockAPI.jsx     # External API table
    │   ├── App.jsx             # Router + auth state
    │   ├── main.jsx            # React entry point
    │   └── index.css           # Global design system
    ├── vite.config.js          # Vite + dev proxy
    └── package.json
```

## ⚡ Quick Start

### Step 1 — Configure MongoDB

Edit `backend/.env`:
```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/employeeDB?retryWrites=true&w=majority
```
Replace with your actual MongoDB Atlas connection string.

### Step 2 — Start the Backend
```bash
cd backend
npm run dev
```
You should see:
```
🚀 Server running on http://localhost:5000
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
```

### Step 3 — Start the Frontend
```bash
cd frontend
npm run dev
```
Open → **http://localhost:3000**

## 🔐 Login Credentials
```
Username: admin
Password: admin123
```

## 🛣️ API Endpoints

| Method | Route             | Description                  |
|--------|-------------------|------------------------------|
| POST   | `/login`          | Authenticate (hardcoded)     |
| POST   | `/employees`      | Add a new employee           |
| GET    | `/employees`      | Fetch all employees          |
| GET    | `/mock-employees` | Proxy JSONPlaceholder users  |

## 🗄️ MongoDB

- **Atlas URI** stored in `.env` (never hardcoded)
- **Collection**: `employees`
- **Fields**: `name`, `email` (unique), `department`, `createdAt`, `updatedAt`

## 📦 Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, Vite 5, React Router v6 |
| Backend   | Node.js, Express 4                |
| Database  | MongoDB Atlas, Mongoose 8         |
| Dev Tools | Nodemon, CORS, dotenv             |

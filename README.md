# Finance Tracker REST API

A simple REST API built with **Node.js**, **Express**, and **Firebase Firestore** for managing Users, Expenses, and Income.

---

## Project Structure

```
RESTAPI_Assignment/
├── config/
│   └── firebase.js          # Firebase Admin SDK initialization
├── controllers/
│   ├── userController.js    # CRUD logic for Users
│   ├── expenseController.js # CRUD logic for Expenses
│   └── incomeController.js  # CRUD logic for Income
├── routes/
│   ├── userRoutes.js        # Express routes for /users
│   ├── expenseRoutes.js     # Express routes for /expenses
│   └── incomeRoutes.js      # Express routes for /income
├── .env                     # Environment variables (not committed)
├── .env.example             # Template for environment variables
├── .gitignore
├── app.js                   # Entry point
├── package.json
└── README.md
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- A [Firebase](https://firebase.google.com/) project with **Firestore** enabled

---

## Firebase Setup

1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Create a new project (or use an existing one).
3. Navigate to **Firestore Database** and click **Create database** (start in test mode for development).
4. Go to **Project Settings → Service Accounts**.
5. Click **Generate new private key** – this downloads a JSON file.
6. Copy the values from the JSON file into your `.env` file (see below).

---

## Installation & Running Locally

### 1. Clone or download the project

```bash
git clone <your-repo-url>
cd RESTAPI_Assignment
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env   # macOS / Linux
copy .env.example .env  # Windows
```

Open `.env` and fill in your Firebase credentials:


> **Important:** Keep `.env` out of version control. It is already listed in `.gitignore`.

### 4. Start the server

```bash
# Production
npm start

# Development (auto-restart on file changes)
npm run dev
```

The server will start at `http://localhost:3000`.

---

## API Endpoints

### Root

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API description and list of all available endpoints |

---

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | Retrieve all users |
| POST | `/users` | Add a new user |
| PUT | `/users/:id` | Update an existing user by ID |
| DELETE | `/users/:id` | Delete a user by ID |

**POST /users – Request body:**
```json
{
  "name": "Alice Johnson",
  "email": "alice@example.com"
}
```

---

### Expenses

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/expenses` | Retrieve all expenses |
| POST | `/expenses` | Add a new expense |
| PUT | `/expenses/:id` | Update an existing expense by ID |
| DELETE | `/expenses/:id` | Delete an expense by ID |

**POST /expenses – Request body:**
```json
{
  "title": "Grocery Shopping",
  "amount": 75.50,
  "category": "Food",
  "date": "2024-08-03"
}
```

---

### Income

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/income` | Retrieve all income records |
| POST | `/income` | Add a new income record |
| PUT | `/income/:id` | Update an existing income record by ID |
| DELETE | `/income/:id` | Delete an income record by ID |

**POST /income – Request body:**
```json
{
  "title": "Monthly Salary",
  "amount": 3000.00,
  "source": "Employer",
  "date": "2024-08-01"
}
```

---

## Response Format

All responses follow a consistent JSON structure:

**Success:**
```json
{
  "success": true,
  "message": "...",
  "data": { ... }
}
```

**Error:**
```json
{
  "success": false,
  "message": "Descriptive error message"
}
```

---

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `express` | ^4.19.2 | Web framework |
| `firebase-admin` | ^12.2.0 | Firestore database access |
| `dotenv` | ^16.4.5 | Environment variable management |
| `cors` | ^2.8.5 | Cross-Origin Resource Sharing |
| `nodemon` *(dev)* | ^3.1.4 | Auto-restart in development |

Install all dependencies with:
```bash
npm install
```

require("dotenv").config();
const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/userRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const incomeRoutes = require("./routes/incomeRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Root endpoint – API description and available endpoints
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to the Finance Tracker REST API",
    description:
      "A simple REST API built with Node.js, Express and Firebase Firestore for managing users, expenses and income.",
    endpoints: {
      users: {
        "GET /users": "Retrieve all users",
        "POST /users": "Add a new user",
        "PUT /users/:id": "Update an existing user by ID",
        "DELETE /users/:id": "Delete a user by ID",
      },
      expenses: {
        "GET /expenses": "Retrieve all expenses",
        "POST /expenses": "Add a new expense",
        "PUT /expenses/:id": "Update an existing expense by ID",
        "DELETE /expenses/:id": "Delete an expense by ID",
      },
      income: {
        "GET /income": "Retrieve all income records",
        "POST /income": "Add a new income record",
        "PUT /income/:id": "Update an existing income record by ID",
        "DELETE /income/:id": "Delete an income record by ID",
      },
    },
  });
});

// Routes
app.use("/users", userRoutes);
app.use("/expenses", expenseRoutes);
app.use("/income", incomeRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API root: http://localhost:${PORT}/`);
});

module.exports = app;

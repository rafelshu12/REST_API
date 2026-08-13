const express = require("express");
const router = express.Router();
const {
  getAllExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} = require("../controllers/expenseController");

// GET /expenses
router.get("/", getAllExpenses);

// POST /expenses
router.post("/", createExpense);

// PUT /expenses/:id
router.put("/:id", updateExpense);

// DELETE /expenses/:id
router.delete("/:id", deleteExpense);

module.exports = router;

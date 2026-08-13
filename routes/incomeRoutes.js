const express = require("express");
const router = express.Router();
const {
  getAllIncome,
  createIncome,
  updateIncome,
  deleteIncome,
} = require("../controllers/incomeController");

// GET /income
router.get("/", getAllIncome);

// POST /income
router.post("/", createIncome);

// PUT /income/:id
router.put("/:id", updateIncome);

// DELETE /income/:id
router.delete("/:id", deleteIncome);

module.exports = router;

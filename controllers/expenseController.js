const { db } = require("../config/firebase");

// Firestore collection name
const COLLECTION = "expenses";

/**
 * GET /expenses
 * Retrieve all expenses from Firestore.
 */
const getAllExpenses = async (req, res) => {
  try {
    const snapshot = await db
      .collection(COLLECTION)
      .orderBy("date", "desc")
      .get();

    const expenses = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.status(200).json({
      success: true,
      count: expenses.length,
      data: expenses,
    });
  } catch (error) {
    console.error("Error fetching expenses:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve expenses",
      error: error.message,
    });
  }
};

/**
 * POST /expenses
 * Add a new expense to Firestore.
 * Expected body: { title, amount, category, date }
 */
const createExpense = async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;

    // Input validation
    if (!title || amount === undefined || !category || !date) {
      return res.status(400).json({
        success: false,
        message:
          "Fields 'title', 'amount', 'category', and 'date' are required",
      });
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount < 0) {
      return res.status(400).json({
        success: false,
        message: "'amount' must be a non-negative number",
      });
    }

    const newExpense = {
      title: title.trim(),
      amount: parsedAmount,
      category: category.trim(),
      date: date,
      createdAt: new Date().toISOString(),
    };

    const docRef = await db.collection(COLLECTION).add(newExpense);

    res.status(201).json({
      success: true,
      message: "Expense created successfully",
      data: { id: docRef.id, ...newExpense },
    });
  } catch (error) {
    console.error("Error creating expense:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create expense",
      error: error.message,
    });
  }
};

/**
 * PUT /expenses/:id
 * Update an existing expense by ID.
 * Expected body: { title?, amount?, category?, date? }
 */
const updateExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, amount, category, date } = req.body;

    if (!title && amount === undefined && !category && !date) {
      return res.status(400).json({
        success: false,
        message:
          "Provide at least one field to update: 'title', 'amount', 'category', or 'date'",
      });
    }

    const docRef = db.collection(COLLECTION).doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: `Expense with ID '${id}' not found`,
      });
    }

    const updates = {};
    if (title) updates.title = title.trim();
    if (amount !== undefined) {
      const parsedAmount = parseFloat(amount);
      if (isNaN(parsedAmount) || parsedAmount < 0) {
        return res.status(400).json({
          success: false,
          message: "'amount' must be a non-negative number",
        });
      }
      updates.amount = parsedAmount;
    }
    if (category) updates.category = category.trim();
    if (date) updates.date = date;
    updates.updatedAt = new Date().toISOString();

    await docRef.update(updates);

    const updatedDoc = await docRef.get();

    res.status(200).json({
      success: true,
      message: "Expense updated successfully",
      data: { id: updatedDoc.id, ...updatedDoc.data() },
    });
  } catch (error) {
    console.error("Error updating expense:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update expense",
      error: error.message,
    });
  }
};

/**
 * DELETE /expenses/:id
 * Delete an expense by ID.
 */
const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    const docRef = db.collection(COLLECTION).doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: `Expense with ID '${id}' not found`,
      });
    }

    await docRef.delete();

    res.status(200).json({
      success: true,
      message: "Expense deleted successfully",
      data: { id },
    });
  } catch (error) {
    console.error("Error deleting expense:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete expense",
      error: error.message,
    });
  }
};

module.exports = {
  getAllExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
};

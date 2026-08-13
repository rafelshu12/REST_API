const { db } = require("../config/firebase");

// Firestore collection name
const COLLECTION = "income";

/**
 * GET /income
 * Retrieve all income records from Firestore.
 */
const getAllIncome = async (req, res) => {
  try {
    const snapshot = await db
      .collection(COLLECTION)
      .orderBy("date", "desc")
      .get();

    const income = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.status(200).json({
      success: true,
      count: income.length,
      data: income,
    });
  } catch (error) {
    console.error("Error fetching income:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve income records",
      error: error.message,
    });
  }
};

/**
 * POST /income
 * Add a new income record to Firestore.
 * Expected body: { title, amount, source, date }
 */
const createIncome = async (req, res) => {
  try {
    const { title, amount, source, date } = req.body;

    // Input validation
    if (!title || amount === undefined || !source || !date) {
      return res.status(400).json({
        success: false,
        message:
          "Fields 'title', 'amount', 'source', and 'date' are required",
      });
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount < 0) {
      return res.status(400).json({
        success: false,
        message: "'amount' must be a non-negative number",
      });
    }

    const newIncome = {
      title: title.trim(),
      amount: parsedAmount,
      source: source.trim(),
      date: date,
      createdAt: new Date().toISOString(),
    };

    const docRef = await db.collection(COLLECTION).add(newIncome);

    res.status(201).json({
      success: true,
      message: "Income record created successfully",
      data: { id: docRef.id, ...newIncome },
    });
  } catch (error) {
    console.error("Error creating income:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create income record",
      error: error.message,
    });
  }
};

/**
 * PUT /income/:id
 * Update an existing income record by ID.
 * Expected body: { title?, amount?, source?, date? }
 */
const updateIncome = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, amount, source, date } = req.body;

    if (!title && amount === undefined && !source && !date) {
      return res.status(400).json({
        success: false,
        message:
          "Provide at least one field to update: 'title', 'amount', 'source', or 'date'",
      });
    }

    const docRef = db.collection(COLLECTION).doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: `Income record with ID '${id}' not found`,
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
    if (source) updates.source = source.trim();
    if (date) updates.date = date;
    updates.updatedAt = new Date().toISOString();

    await docRef.update(updates);

    const updatedDoc = await docRef.get();

    res.status(200).json({
      success: true,
      message: "Income record updated successfully",
      data: { id: updatedDoc.id, ...updatedDoc.data() },
    });
  } catch (error) {
    console.error("Error updating income:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update income record",
      error: error.message,
    });
  }
};

/**
 * DELETE /income/:id
 * Delete an income record by ID.
 */
const deleteIncome = async (req, res) => {
  try {
    const { id } = req.params;

    const docRef = db.collection(COLLECTION).doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: `Income record with ID '${id}' not found`,
      });
    }

    await docRef.delete();

    res.status(200).json({
      success: true,
      message: "Income record deleted successfully",
      data: { id },
    });
  } catch (error) {
    console.error("Error deleting income:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete income record",
      error: error.message,
    });
  }
};

module.exports = { getAllIncome, createIncome, updateIncome, deleteIncome };

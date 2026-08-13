const { db } = require("../config/firebase");

// Firestore collection name
const COLLECTION = "users";

/**
 * GET /users
 * Retrieve all users from Firestore.
 */
const getAllUsers = async (req, res) => {
  try {
    const snapshot = await db.collection(COLLECTION).get();

    const users = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve users",
      error: error.message,
    });
  }
};

/**
 * POST /users
 * Add a new user to Firestore.
 * Expected body: { name, email }
 */
const createUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    // Basic input validation
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Fields 'name' and 'email' are required",
      });
    }

    // Simple email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    const newUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      createdAt: new Date().toISOString(),
    };

    const docRef = await db.collection(COLLECTION).add(newUser);

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: { id: docRef.id, ...newUser },
    });
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create user",
      error: error.message,
    });
  }
};

/**
 * PUT /users/:id
 * Update an existing user by ID.
 * Expected body: { name?, email? }
 */
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    if (!name && !email) {
      return res.status(400).json({
        success: false,
        message: "Provide at least one field to update: 'name' or 'email'",
      });
    }

    // Verify the document exists
    const docRef = db.collection(COLLECTION).doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: `User with ID '${id}' not found`,
      });
    }

    const updates = {};
    if (name) updates.name = name.trim();
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          message: "Invalid email format",
        });
      }
      updates.email = email.trim().toLowerCase();
    }
    updates.updatedAt = new Date().toISOString();

    await docRef.update(updates);

    const updatedDoc = await docRef.get();

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: { id: updatedDoc.id, ...updatedDoc.data() },
    });
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update user",
      error: error.message,
    });
  }
};

/**
 * DELETE /users/:id
 * Delete a user by ID.
 */
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const docRef = db.collection(COLLECTION).doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: `User with ID '${id}' not found`,
      });
    }

    await docRef.delete();

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: { id },
    });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete user",
      error: error.message,
    });
  }
};

module.exports = { getAllUsers, createUser, updateUser, deleteUser };

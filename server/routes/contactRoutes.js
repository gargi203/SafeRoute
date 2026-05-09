import express from "express";

import {
  addContact,
  getContacts,
  deleteContact,
} from "../controllers/contactController.js";

const router = express.Router();

// Add
router.post("/", addContact);

// Get
router.get("/:userId", getContacts);

// Delete
router.delete("/:id", deleteContact);

export default router;
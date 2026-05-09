import express from "express";

import {
  createSOS,
  getSOSAlerts,
} from "../controllers/sosController.js";

const router = express.Router();

// Create SOS
router.post("/", createSOS);

// Get Alerts
router.get("/:userId", getSOSAlerts);

export default router;
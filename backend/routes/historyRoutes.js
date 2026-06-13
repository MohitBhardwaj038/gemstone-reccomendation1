const express = require("express");
const router = express.Router();
const {
  getHistory,
  deleteHistoryEntry,
  clearHistory,
} = require("../controllers/historyController");
const { requireAuth } = require("../middleware/auth");

// All history routes require authentication
router.use(requireAuth);

// GET /api/history — Get all history
router.get("/", getHistory);

// DELETE /api/history/:id — Delete one entry
router.delete("/:id", deleteHistoryEntry);

// DELETE /api/history — Clear all history
router.delete("/", clearHistory);

module.exports = router;

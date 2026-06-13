const express = require("express");
const router = express.Router();
const {
  getAllGemstones,
  getRecommendation,
} = require("../controllers/gemstoneController");
const { optionalAuth } = require("../middleware/auth");

// GET /api/gemstones - Get all gemstones
router.get("/gemstones", getAllGemstones);

// POST /api/recommend - Get recommendations based on user input
// Uses optionalAuth so history is saved for logged-in users
router.post("/recommend", optionalAuth, getRecommendation);

module.exports = router;

const express = require("express");
const router = express.Router();
const { signup, signin, getMe } = require("../controllers/authController");
const { requireAuth } = require("../middleware/auth");

// POST /api/auth/signup
router.post("/signup", signup);

// POST /api/auth/signin
router.post("/signin", signin);

// GET /api/auth/me — requires token
router.get("/me", requireAuth, getMe);

module.exports = router;

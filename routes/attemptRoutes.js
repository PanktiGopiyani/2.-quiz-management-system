const express = require("express");
const router = express.Router();

const {
  startQuiz,
  submitQuiz
} = require("../controllers/attemptController");

const protect = require("../middleware/authMiddleware");

// START QUIZ
router.post("/:id/start", protect, startQuiz);

// SUBMIT QUIZ
router.post("/:id/submit", protect, submitQuiz);

module.exports = router;
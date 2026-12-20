const express = require("express");
const router = express.Router();

const {
  createQuestion,
  getQuestionsForQuiz,
  updateQuestion,
  deleteQuestion
} = require("../controllers/questionController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// ADD QUESTIONS (Admin only)
router.post("/:id/questions", protect, authorizeRoles("Admin"), createQuestion);

// GET QUESTIONS (Logged-in users)
router.get("/:id/questions", protect, getQuestionsForQuiz);

// UPDATE QUESTION (Admin only)
router.put("/questions/:id", protect, authorizeRoles("Admin"), updateQuestion);

// DELETE QUESTION (Admin only)
router.delete("/questions/:id", protect, authorizeRoles("Admin"), deleteQuestion);

module.exports = router;
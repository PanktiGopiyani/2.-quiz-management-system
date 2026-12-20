
const express = require("express");
const router = express.Router();

const {
  createQuiz,
  getAllQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz
} = require("../controllers/quizController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// CREATE QUIZ (Admin only)
router.post("/", protect, authorizeRoles("Admin"), createQuiz);

// GET ALL QUIZZES
router.get("/", protect, getAllQuizzes);

// GET QUIZ BY ID
router.get("/:id", protect, getQuizById);

// UPDATE QUIZ (Admin only)
router.put("/:id", protect, authorizeRoles("Admin"), updateQuiz);

// DELETE QUIZ (Admin only)
router.delete("/:id", protect, authorizeRoles("Admin"), deleteQuiz);

module.exports = router;

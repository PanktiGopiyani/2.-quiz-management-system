
const Quiz = require("../models/Quiz");

// CREATE QUIZ
const createQuiz = async (quizData, userId) => {
  const { title, description, duration } = quizData;

  if (!title || !duration) {
    throw new Error("Title and duration are required.");
  }

  if (duration < 1) {
    throw new Error("Duration must be at least 1 minute.");
  }

  return await Quiz.create({
    title,
    description,
    duration,
    createdBy: userId
  });
};

// GET ALL QUIZZES
const getAllQuizzes = async (user) => {
  const filter = {};

  if (user.role !== "Admin") {
    filter.isPublished = true;
  }

  return await Quiz.find(filter).sort({ createdAt: -1 });
};

// GET QUIZ BY ID
const getQuizById = async (quizId, user) => {
  const quiz = await Quiz.findById(quizId);

  if (!quiz) {
    throw new Error("Quiz not found.");
  }

  if (user.role !== "Admin" && !quiz.isPublished) {
    throw new Error("This quiz is not available.");
  }

  return quiz;
};

// UPDATE QUIZ
const updateQuiz = async (quizId, quizData) => {
  const quiz = await Quiz.findById(quizId);

  if (!quiz) {
    throw new Error("Quiz not found.");
  }

  const { title, description, duration, isPublished } = quizData;

  if (duration !== undefined && duration < 1) {
    throw new Error("Duration must be at least 1 minute.");
  }

  if (title !== undefined) quiz.title = title;
  if (description !== undefined) quiz.description = description;
  if (duration !== undefined) quiz.duration = duration;
  if (isPublished !== undefined) quiz.isPublished = isPublished;

  await quiz.save();

  return quiz;
};

// DELETE QUIZ
const deleteQuiz = async (quizId) => {
  const quiz = await Quiz.findByIdAndDelete(quizId);

  if (!quiz) {
    throw new Error("Quiz not found.");
  }

  return { message: "Quiz deleted successfully." };
};

module.exports = {
  createQuiz,
  getAllQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz
};

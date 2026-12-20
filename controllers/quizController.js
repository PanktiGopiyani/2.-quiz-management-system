
const quizPresenter = require("../presenters/quizPresenter");

// CREATE QUIZ
const createQuiz = async (req, res) => {
  try {
    const quiz = await quizPresenter.createQuiz(req.body, req.user.id);

    res.status(201).json({
      success: true,
      message: "Quiz created successfully.",
      data: quiz
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// GET ALL QUIZZES
const getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await quizPresenter.getAllQuizzes(req.user);

    res.status(200).json({
      success: true,
      data: quizzes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET QUIZ BY ID
const getQuizById = async (req, res) => {
  try {
    const quiz = await quizPresenter.getQuizById(req.params.id, req.user);

    res.status(200).json({
      success: true,
      data: quiz
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE QUIZ
const updateQuiz = async (req, res) => {
  try {
    const quiz = await quizPresenter.updateQuiz(req.params.id, req.body);

    res.status(200).json({
      success: true,
      message: "Quiz updated successfully.",
      data: quiz
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// DELETE QUIZ
const deleteQuiz = async (req, res) => {
  try {
    const result = await quizPresenter.deleteQuiz(req.params.id);

    res.status(200).json({
      success: true,
      ...result
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createQuiz,
  getAllQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz
};

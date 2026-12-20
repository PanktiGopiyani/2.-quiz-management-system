const questionPresenter = require("../presenters/questionPresenter");

// ADD ONE OR MANY QUESTIONS
const createQuestion = async (req, res) => {
  try {
    const questions = await questionPresenter.createQuestion(
      req.params.id,
      req.body
    );

    res.status(201).json({
      success: true,
      message: `${questions.length} question(s) added successfully.`,
      data: questions
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// GET QUESTIONS WITHOUT CORRECT ANSWERS
const getQuestionsForQuiz = async (req, res) => {
  try {
    const questions = await questionPresenter.getQuestionsForQuiz(
      req.params.id,
      req.user
    );

    res.status(200).json({
      success: true,
      data: questions
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE QUESTION
const updateQuestion = async (req, res) => {
  try {
    const question = await questionPresenter.updateQuestion(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Question updated successfully.",
      data: question
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// DELETE QUESTION
const deleteQuestion = async (req, res) => {
  try {
    const result = await questionPresenter.deleteQuestion(req.params.id);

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
  createQuestion,
  getQuestionsForQuiz,
  updateQuestion,
  deleteQuestion
};
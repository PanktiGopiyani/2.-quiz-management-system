const attemptPresenter = require("../presenters/attemptPresenter");

// START QUIZ
const startQuiz = async (req, res) => {
  try {
    const data = await attemptPresenter.startQuiz(
      req.params.id,
      req.user.id
    );

    res.status(201).json({
      success: true,
      message: "Quiz started successfully.",
      data
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// SUBMIT QUIZ
const submitQuiz = async (req, res) => {
  try {
    const result = await attemptPresenter.submitQuiz(
      req.params.id,
      req.user.id,
      req.body.answers
    );

    res.status(201).json({
      success: true,
      message: "Quiz submitted successfully.",
      data: result
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  startQuiz,
  submitQuiz
};
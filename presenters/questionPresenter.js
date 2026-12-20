const Question = require("../models/Question");
const Quiz = require("../models/Quiz");

// ADD ONE OR MANY QUESTIONS
const createQuestion = async (quizId, questionData) => {
  const quiz = await Quiz.findById(quizId);

  if (!quiz) {
    throw new Error("Quiz not found.");
  }

  const questions = Array.isArray(questionData)
    ? questionData
    : [questionData];

  if (questions.length === 0) {
    throw new Error("Please provide at least one question.");
  }

  for (const item of questions) {
    const { questionText, options, correctAnswer, marks } = item;

    if (
      typeof questionText !== "string" ||
      !questionText.trim() ||
      !Array.isArray(options) ||
      !correctAnswer
    ) {
      throw new Error("Every question must have question text, four options, and a correct answer.");
    }

    if (
      options.length !== 4 ||
      options.some(option => typeof option !== "string" || !option.trim())
    ) {
      throw new Error("Exactly four non-empty options are required.");
    }

    if (!options.includes(correctAnswer)) {
      throw new Error("Correct answer must match one of the four options.");
    }

    if (marks !== undefined && (typeof marks !== "number" || marks < 1)) {
      throw new Error("Marks must be at least 1.");
    }
  }

  const questionDocuments = questions.map(item => ({
    quiz: quizId,
    questionText: item.questionText.trim(),
    options: item.options,
    correctAnswer: item.correctAnswer,
    marks: item.marks === undefined ? 1 : item.marks
  }));

  return await Question.create(questionDocuments);
};

// GET QUESTIONS WITHOUT CORRECT ANSWERS
const getQuestionsForQuiz = async (quizId, user) => {
  const quiz = await Quiz.findById(quizId);

  if (!quiz) {
    throw new Error("Quiz not found.");
  }

  if (user.role !== "Admin" && !quiz.isPublished) {
    throw new Error("This quiz is not available.");
  }

  return await Question.find({ quiz: quizId })
    .select("-correctAnswer");
};

// UPDATE QUESTION
const updateQuestion = async (questionId, questionData) => {
  const question = await Question.findById(questionId);

  if (!question) {
    throw new Error("Question not found.");
  }

  const { questionText, options, correctAnswer, marks } = questionData;

  if (questionText !== undefined) {
    if (typeof questionText !== "string" || !questionText.trim()) {
      throw new Error("Question text cannot be empty.");
    }

    question.questionText = questionText;
  }

  if (options !== undefined) {
    if (
      !Array.isArray(options) ||
      options.length !== 4 ||
      options.some(option => typeof option !== "string" || !option.trim())
    ) {
      throw new Error("Exactly four non-empty options are required.");
    }

    question.options = options;
  }

  if (correctAnswer !== undefined) {
    question.correctAnswer = correctAnswer;
  }

  if (!question.options.includes(question.correctAnswer)) {
    throw new Error("Correct answer must match one of the four options.");
  }

  if (marks !== undefined) {
    if (typeof marks !== "number" || marks < 1) {
      throw new Error("Marks must be at least 1.");
    }

    question.marks = marks;
  }

  await question.save();

  return question;
};

// DELETE QUESTION
const deleteQuestion = async (questionId) => {
  const question = await Question.findByIdAndDelete(questionId);

  if (!question) {
    throw new Error("Question not found.");
  }

  return { message: "Question deleted successfully." };
};

module.exports = {
  createQuestion,
  getQuestionsForQuiz,
  updateQuestion,
  deleteQuestion
};
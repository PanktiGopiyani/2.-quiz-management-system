const Quiz = require("../models/Quiz");
const Question = require("../models/Question");
const Result = require("../models/Result");
const Attempt = require("../models/Attempt");

// START QUIZ
const startQuiz = async (quizId, userId) => {
  const quiz = await Quiz.findById(quizId);

  if (!quiz) {
    throw new Error("Quiz not found.");
  }

  if (!quiz.isPublished) {
    throw new Error("This quiz is not available.");
  }

  const questionCount = await Question.countDocuments({ quiz: quizId });

  if (questionCount === 0) {
    throw new Error("This quiz has no questions.");
  }

  const startedAt = new Date();
  const expiresAt = new Date(
    startedAt.getTime() + quiz.duration * 60 * 1000
  );

  const attempt = await Attempt.create({
    user: userId,
    quiz: quizId,
    startedAt,
    expiresAt
  });

  return { attempt, quiz, questionCount };
};

// SUBMIT QUIZ AND CALCULATE SCORE
const submitQuiz = async (quizId, userId, answers) => {
  const quiz = await Quiz.findById(quizId);

  if (!quiz) {
    throw new Error("Quiz not found.");
  }

  if (!quiz.isPublished) {
    throw new Error("This quiz is not available.");
  }

  const attempt = await Attempt.findOne({
    quiz: quizId,
    user: userId,
    status: "In Progress"
  }).sort({ createdAt: -1 });

  if (!attempt) {
    throw new Error("Please start the quiz before submitting.");
  }

  if (new Date() > attempt.expiresAt) {
    throw new Error("Quiz time has expired. Submission is not allowed.");
  }

  if (!Array.isArray(answers)) {
    throw new Error("Answers must be provided as an array.");
  }

  const questions = await Question.find({ quiz: quizId });

  if (questions.length === 0) {
    throw new Error("This quiz has no questions.");
  }

  const questionMap = new Map(
    questions.map(question => [question._id.toString(), question])
  );

  const submittedAnswers = new Map();

  for (const item of answers) {
    if (
      !item ||
      typeof item.questionId !== "string" ||
      typeof item.answer !== "string"
    ) {
      throw new Error("Each answer must contain questionId and answer.");
    }

    if (!questionMap.has(item.questionId)) {
      throw new Error("An invalid question ID was submitted.");
    }

    if (submittedAnswers.has(item.questionId)) {
      throw new Error("Duplicate question answers are not allowed.");
    }

    const question = questionMap.get(item.questionId);

    if (
      item.answer.trim() !== "" &&
      !question.options.includes(item.answer)
    ) {
      throw new Error("An invalid answer option was submitted.");
    }

    submittedAnswers.set(item.questionId, item.answer);
  }

  let score = 0;
  let correctAnswers = 0;
  let wrongAnswers = 0;
  let unanswered = 0;
  let totalMarks = 0;

  for (const question of questions) {
    totalMarks += question.marks;

    const answer = submittedAnswers.get(question._id.toString());

    if (answer === undefined || answer.trim() === "") {
      unanswered++;
    } else if (answer === question.correctAnswer) {
      score += question.marks;
      correctAnswers++;
    } else {
      wrongAnswers++;
    }
  }

  const percentage = totalMarks > 0
    ? Number(((score / totalMarks) * 100).toFixed(2))
    : 0;

  const result = await Result.create({
    user: userId,
    quiz: quizId,
    score,
    totalMarks,
    correctAnswers,
    wrongAnswers,
    unanswered,
    percentage
  });

  attempt.status = "Submitted";
  await attempt.save();

  return result;
};

module.exports = {
  startQuiz,
  submitQuiz
};
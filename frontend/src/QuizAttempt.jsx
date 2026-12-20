
import { useEffect, useState } from "react";
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Send,
  Flag
} from "lucide-react";
import api from "./api";
import "./QuizAttempt.css";

function QuizAttempt({ quiz, onBack, onComplete }) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);
  const [seconds, setSeconds] = useState(
    (quiz?.duration || 25) * 60
  );
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadQuiz = async () => {
      try {
        await api.post(`/quizzes/${quiz._id}/start`);

        const response = await api.get(
          `/quizzes/${quiz._id}/questions`
        );

        const result = response.data;

        const data =
          result.data?.questions ||
          result.data ||
          result.questions ||
          [];

        if (active) {
          setQuestions(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
            "Unable to load quiz questions."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadQuiz();

    return () => {
      active = false;
    };
  }, [quiz._id]);

  useEffect(() => {
    if (loading || submitting || questions.length === 0) return;

    if (seconds <= 0) {
      handleSubmit();
      return;
    }

    const timer = setInterval(() => {
      setSeconds((value) => value - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds, loading, submitting, questions.length]);

  const formatTime = (value) => {
    const minutes = Math.floor(value / 60);
    const remaining = value % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remaining
    ).padStart(2, "0")}`;
  };

  const selectAnswer = (questionId, answer) => {
    setAnswers((previous) => ({
      ...previous,
      [questionId]: answer
    }));
  };

  const handleSubmit = async () => {
    if (submitting) return;

    setSubmitting(true);
    setError("");

    try {
      const answerList = questions.map((question) => ({
        questionId: question._id,
        answer: answers[question._id] || null
      }));

      const response = await api.post(
        `/quizzes/${quiz._id}/submit`,
        { answers: answerList }
      );

      onComplete(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Unable to submit your quiz. Please try again."
      );

      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="quiz-loading">
        Loading your quiz...
      </div>
    );
  }

  if (error && questions.length === 0) {
    return (
      <div className="quiz-loading">
        <p>{error}</p>
        <button onClick={onBack}>Go back</button>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="quiz-loading">
        No questions are available for this quiz.
        <button onClick={onBack}>Go back</button>
      </div>
    );
  }

  const question = questions[current];
  const selected = answers[question._id];
  const options = question.options || [];

  return (
    <div className="attempt-page">
      <header className="attempt-header">
        <button className="attempt-back" onClick={onBack}>
          <ChevronLeft size={18} /> Exit Quiz
        </button>

        <div className="attempt-title">
          <strong>{quiz.title}</strong>
          <span>
            Question {current + 1} of {questions.length}
          </span>
        </div>

        <div className={`attempt-timer ${seconds < 60 ? "danger" : ""}`}>
          <Clock size={18} />
          {formatTime(seconds)}
        </div>
      </header>

      <div className="attempt-progress">
        <div
          style={{
            width: `${((current + 1) / questions.length) * 100}%`
          }}
        />
      </div>

      <main className="attempt-content">
        <div className="attempt-question-card">
          <div className="question-label">
            <span>QUESTION {current + 1}</span>
            <span>{question.marks || 1} MARKS</span>
          </div>

          <h1>{question.questionText || question.question}</h1>

          <p className="question-instruction">
            Select one correct answer.
          </p>

          <div className="answer-options">
            {options.map((option, index) => {
              const optionText =
                typeof option === "string"
                  ? option
                  : option.text || option.optionText || option.value;

              const optionValue =
                typeof option === "string"
                  ? option
                  : optionText;

              return (
                <button
                  key={index}
                  className={`answer-option ${
                    selected === optionValue ? "selected" : ""
                  }`}
                  onClick={() =>
                    selectAnswer(question._id, optionValue)
                  }
                >
                  <span className="option-letter">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{optionText}</span>
                </button>
              );
            })}
          </div>

          {error && (
            <p className="attempt-error">{error}</p>
          )}

          <div className="attempt-navigation">
            <button
              className="previous-button"
              disabled={current === 0}
              onClick={() => setCurrent((value) => value - 1)}
            >
              <ChevronLeft size={18} /> Previous
            </button>

            {current < questions.length - 1 ? (
              <button
                className="next-button"
                onClick={() => setCurrent((value) => value + 1)}
              >
                Next Question <ChevronRight size={18} />
              </button>
            ) : (
              <button
                className="finish-button"
                onClick={handleSubmit}
                disabled={submitting}
              >
                <Send size={17} />
                {submitting ? "Submitting..." : "Submit Quiz"}
              </button>
            )}
          </div>
        </div>

        <aside className="question-sidebar">
          <h3>Question Navigator</h3>
          <p>Choose a question to visit.</p>

          <div className="question-number-grid">
            {questions.map((item, index) => (
              <button
                key={item._id}
                className={[
                  current === index ? "current" : "",
                  answers[item._id] ? "answered" : ""
                ].join(" ")}
                onClick={() => setCurrent(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <div className="navigator-legend">
            <span>
              <i className="legend-current" /> Current
            </span>
            <span>
              <i className="legend-answered" /> Answered
            </span>
            <span>
              <i className="legend-empty" /> Unanswered
            </span>
          </div>

          <div className="answered-count">
            <Flag size={17} />
            {Object.keys(answers).length} of {questions.length} answered
          </div>

          <button
            className="sidebar-submit"
            onClick={handleSubmit}
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Submit Quiz"}
          </button>
        </aside>
      </main>
    </div>
  );
}

export default QuizAttempt;

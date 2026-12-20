import React, { useEffect, useState } from "react";
import { ArrowLeft, Plus, Trash2, RefreshCw } from "lucide-react";
import api from "./api";
import "./ManageQuestions.css";

function ManageQuestions({ onBack }) {
  const [quizzes, setQuizzes] = useState([]);
  const [selectedQuiz, setSelectedQuiz] = useState("");
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    questionText: "",
    options: ["", "", "", ""],
    correctAnswer: "",
    marks: 1,
  });

  const loadQuizzes = async () => {
    try {
      const response = await api.get("/quizzes");
      const data = response.data;
      const list =
        data.data?.quizzes ||
        data.data ||
        data.quizzes ||
        [];

      const quizList = Array.isArray(list) ? list : [];
      setQuizzes(quizList);

      if (quizList.length > 0 && !selectedQuiz) {
        setSelectedQuiz(quizList[0]._id);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load quizzes.");
    }
  };

  const loadQuestions = async (quizId) => {
    if (!quizId) return;

    try {
      setLoading(true);
      setError("");
      const response = await api.get(`/quizzes/${quizId}/questions`);

      const data = response.data;
      const list =
        data.data?.questions ||
        data.data ||
        data.questions ||
        [];

      setQuestions(Array.isArray(list) ? list : []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load questions.");
      setQuestions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuizzes();
  }, []);

  useEffect(() => {
    if (selectedQuiz) {
      loadQuestions(selectedQuiz);
    }
  }, [selectedQuiz]);

  const updateOption = (index, value) => {
    const updatedOptions = [...form.options];
    updatedOptions[index] = value;
    setForm({ ...form, options: updatedOptions });
  };

  const handleAddQuestion = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!form.questionText.trim()) {
      setError("Please enter the question.");
      return;
    }

    if (form.options.some((option) => !option.trim())) {
      setError("Please fill in all four options.");
      return;
    }

    if (!form.correctAnswer) {
      setError("Please select the correct answer.");
      return;
    }

    try {
      await api.post(`/quizzes/${selectedQuiz}/questions`, {
        questionText: form.questionText,
        options: form.options,
        correctAnswer: form.correctAnswer,
        marks: Number(form.marks),
      });

      setMessage("Question added successfully!");

      setForm({
        questionText: "",
        options: ["", "", "", ""],
        correctAnswer: "",
        marks: 1,
      });

      loadQuestions(selectedQuiz);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add question.");
    }
  };

  const handleDeleteQuestion = async (questionId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this question?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/questions/${questionId}`);
      setMessage("Question deleted successfully!");
      loadQuestions(selectedQuiz);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete question.");
    }
  };

  return (
    <div className="manage-questions-page">
      <header className="manage-questions-header">
        <button className="mq-back-button" onClick={onBack}>
          <ArrowLeft size={18} /> Back
        </button>

        <div>
          <h1>Manage Questions</h1>
          <p>Add and manage questions for your quizzes.</p>
        </div>
      </header>

      <main className="manage-questions-content">
        <section className="mq-panel">
          <label htmlFor="quiz-select">Select Quiz</label>

          <select
            id="quiz-select"
            value={selectedQuiz}
            onChange={(e) => setSelectedQuiz(e.target.value)}
          >
            <option value="">Choose a quiz</option>
            {quizzes.map((quiz) => (
              <option key={quiz._id} value={quiz._id}>
                {quiz.title}
              </option>
            ))}
          </select>
        </section>

        {selectedQuiz && (
          <>
            <section className="mq-panel">
              <h2><Plus size={20} /> Add New Question</h2>

              <form onSubmit={handleAddQuestion}>
                <label>Question</label>
                <textarea
                  value={form.questionText}
                  onChange={(e) =>
                    setForm({ ...form, questionText: e.target.value })
                  }
                  placeholder="Enter your question"
                  required
                />

                <label>Answer Options</label>

                {form.options.map((option, index) => (
                  <div className="mq-option-input" key={index}>
                    <span>{String.fromCharCode(65 + index)}</span>
                    <input
                      value={option}
                      onChange={(e) => updateOption(index, e.target.value)}
                      placeholder={`Enter option ${index + 1}`}
                      required
                    />
                  </div>
                ))}

                <label>Correct Answer</label>
                <select
                  value={form.correctAnswer}
                  onChange={(e) =>
                    setForm({ ...form, correctAnswer: e.target.value })
                  }
                  required
                >
                  <option value="">Select correct option</option>
                  {form.options.map((option, index) => (
                    <option
                      key={index}
                      value={option}
                      disabled={!option.trim()}
                    >
                      {String.fromCharCode(65 + index)} - {option || "Empty option"}
                    </option>
                  ))}
                </select>

                <label>Marks</label>
                <input
                  type="number"
                  min="1"
                  value={form.marks}
                  onChange={(e) =>
                    setForm({ ...form, marks: e.target.value })
                  }
                  required
                />

                <button className="mq-submit-button" type="submit">
                  <Plus size={18} /> Add Question
                </button>
              </form>
            </section>

            <section className="mq-panel">
              <div className="mq-questions-title">
                <h2>Existing Questions ({questions.length})</h2>
                <button onClick={() => loadQuestions(selectedQuiz)}>
                  <RefreshCw size={16} /> Refresh
                </button>
              </div>

              {loading && <p>Loading questions...</p>}

              {!loading && questions.length === 0 && (
                <p className="mq-empty">No questions found for this quiz.</p>
              )}

              <div className="mq-question-list">
                {questions.map((question, index) => (
                  <div className="mq-question-card" key={question._id || index}>
                    <div>
                      <h3>
                        {index + 1}.{" "}
                        {question.questionText || question.question}
                      </h3>

                      <div className="mq-existing-options">
                        {(question.options || []).map((option, optionIndex) => (
                          <span key={optionIndex}>
                            {String.fromCharCode(65 + optionIndex)}.{" "}
                            {typeof option === "string"
                              ? option
                              : option.text || option.optionText || ""}
                          </span>
                        ))}
                      </div>
                    </div>

                    {question._id && (
                      <button
                        className="mq-delete-button"
                        onClick={() => handleDeleteQuestion(question._id)}
                        title="Delete question"
                      >
                        <Trash2 size={17} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {message && <p className="mq-success">{message}</p>}
        {error && <p className="mq-error">{error}</p>}
      </main>
    </div>
  );
}

export default ManageQuestions;

import { useState } from "react";
import { ArrowLeft, Save, BookOpen } from "lucide-react";
import api from "./api";
import "./CreateQuiz.css";

function CreateQuiz({ onBack, onCreated }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    duration: 25,
    isPublished: false
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox"
        ? checked
        : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await api.post("/quizzes", {
        ...form,
        duration: Number(form.duration)
      });

      setMessage("Quiz created successfully!");

      if (onCreated) {
        onCreated(response.data);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to create quiz. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-quiz-page">
      <button className="create-back" onClick={onBack}>
        <ArrowLeft size={18} /> Back to Admin Dashboard
      </button>

      <div className="create-quiz-card">
        <div className="create-quiz-icon">
          <BookOpen size={28} />
        </div>

        <h1>Create a New Quiz</h1>
        <p>Add the quiz details below to get started.</p>

        <form onSubmit={handleSubmit}>
          <label>Quiz Title</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Example: JavaScript Basics"
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe what this quiz is about..."
            rows="4"
            required
          />

          <label>Duration (minutes)</label>
          <input
            type="number"
            name="duration"
            min="1"
            value={form.duration}
            onChange={handleChange}
            required
          />

          <label className="publish-checkbox">
            <input
              type="checkbox"
              name="isPublished"
              checked={form.isPublished}
              onChange={handleChange}
            />
            Publish quiz immediately
          </label>

          {message && <div className="create-success">{message}</div>}
          {error && <div className="create-error">{error}</div>}

          <button className="create-submit" disabled={loading}>
            <Save size={18} />
            {loading ? "Creating..." : "Create Quiz"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateQuiz;

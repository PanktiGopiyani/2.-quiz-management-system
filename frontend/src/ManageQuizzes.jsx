import React, { useEffect, useState } from "react";
import { ArrowLeft, Pencil, Trash2, Save, X, BookOpen } from "lucide-react";
import api from "./api";
import "./ManageQuizzes.css";

function ManageQuizzes({ onBack }) {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    duration: 25,
    isPublished: false,
  });

  const loadQuizzes = async () => {
    try {
      setLoading(true);
      const response = await api.get("/quizzes");

      const data = response.data;
      const list =
        data.data?.quizzes ||
        data.data ||
        data.quizzes ||
        [];

      setQuizzes(Array.isArray(list) ? list : []);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load quizzes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuizzes();
  }, []);

  const startEditing = (quiz) => {
    setEditingId(quiz._id);
    setEditForm({
      title: quiz.title || "",
      description: quiz.description || "",
      duration: quiz.duration || 25,
      isPublished: Boolean(quiz.isPublished),
    });
  };

  const handleSave = async (id) => {
    try {
      await api.put(`/quizzes/${id}`, {
        ...editForm,
        duration: Number(editForm.duration),
      });

      alert("Quiz updated successfully!");
      setEditingId(null);
      loadQuizzes();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to update quiz.");
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this quiz? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      await api.delete(`/quizzes/${id}`);
      alert("Quiz deleted successfully!");
      loadQuizzes();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to delete quiz.");
    }
  };

  return (
    <div className="manage-quizzes-page">
      <header className="manage-quizzes-header">
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={18} /> Back
        </button>

        <div>
          <h1>Manage Quizzes</h1>
          <p>View, edit and manage all your quizzes.</p>
        </div>

        <button className="refresh-button" onClick={loadQuizzes}>
          Refresh
        </button>
      </header>

      <div className="manage-quizzes-content">
        <div className="quiz-count-card">
          <BookOpen size={25} />
          <div>
            <h2>{quizzes.length}</h2>
            <p>Total quizzes</p>
          </div>
        </div>

        {loading && <p className="manage-message">Loading quizzes...</p>}
        {error && <p className="manage-error">{error}</p>}

        {!loading && !error && quizzes.length === 0 && (
          <p className="manage-message">No quizzes found.</p>
        )}

        <div className="manage-quiz-list">
          {quizzes.map((quiz) => (
            <div className="manage-quiz-card" key={quiz._id}>
              {editingId === quiz._id ? (
                <div className="quiz-edit-form">
                  <h3>Edit Quiz</h3>

                  <label>Quiz Title</label>
                  <input
                    value={editForm.title}
                    onChange={(e) =>
                      setEditForm({ ...editForm, title: e.target.value })
                    }
                  />

                  <label>Description</label>
                  <textarea
                    value={editForm.description}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        description: e.target.value,
                      })
                    }
                  />

                  <label>Duration (minutes)</label>
                  <input
                    type="number"
                    min="1"
                    value={editForm.duration}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        duration: e.target.value,
                      })
                    }
                  />

                  <label className="publish-option">
                    <input
                      type="checkbox"
                      checked={editForm.isPublished}
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          isPublished: e.target.checked,
                        })
                      }
                    />
                    Publish this quiz
                  </label>

                  <div className="quiz-card-actions">
                    <button
                      className="save-quiz-button"
                      onClick={() => handleSave(quiz._id)}
                    >
                      <Save size={16} /> Save Changes
                    </button>

                    <button
                      className="cancel-quiz-button"
                      onClick={() => setEditingId(null)}
                    >
                      <X size={16} /> Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="manage-quiz-info">
                    <h3>{quiz.title}</h3>
                    <p>{quiz.description || "No description available."}</p>

                    <div className="manage-quiz-meta">
                      <span>{quiz.duration || 25} minutes</span>
                      <span className={quiz.isPublished ? "published" : "unpublished"}>
                        {quiz.isPublished ? "Published" : "Unpublished"}
                      </span>
                    </div>
                  </div>

                  <div className="quiz-card-actions">
                    <button
                      className="edit-quiz-button"
                      onClick={() => startEditing(quiz)}
                    >
                      <Pencil size={16} /> Edit
                    </button>

                    {quiz._id !== "6b26645487a620e46db66dcf" && (
                      <button
                        className="delete-quiz-button"
                        onClick={() => handleDelete(quiz._id)}
                      >
                        <Trash2 size={16} /> Delete
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ManageQuizzes;
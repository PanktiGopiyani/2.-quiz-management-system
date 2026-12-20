
import { useEffect, useState } from "react";
import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  Trophy,
  Clock,
  LogOut,
  Search,
  Sparkles,
  ArrowRight,
  Target,
  CheckCircle
} from "lucide-react";
import api from "./api";
import "./Dashboard.css";

function Dashboard({ user, onLogout, onStartQuiz, onHistory }) {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const response = await api.get("/quizzes");
        const result = response.data;

        const quizData =
          result.data?.quizzes ||
          result.data ||
          result.quizzes ||
          [];

        setQuizzes(Array.isArray(quizData) ? quizData : []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load quizzes. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchQuizzes();
  }, []);

  const filteredQuizzes = quizzes.filter((quiz) =>
    quiz.title?.toLowerCase().includes(search.toLowerCase())
  );

  const openMyQuizzes = () => {
    document.getElementById("quiz-section")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const sidebarButtonStyle = {
    border: "none",
    font: "inherit",
    textAlign: "left",
    cursor: "pointer",
    width: "100%"
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="dashboard-brand">
          <div className="dashboard-brand-icon">
            <GraduationCap size={25} />
          </div>
          <span>Quiz<span>Master</span></span>
        </div>

        <div className="sidebar-label">MENU</div>

        <div className="sidebar-link active">
          <LayoutDashboard size={19} />
          Dashboard
        </div>

        <button
          className="sidebar-link"
          style={sidebarButtonStyle}
          onClick={openMyQuizzes}
          type="button"
        >
          <BookOpen size={19} />
          My Quizzes
        </button>

        <button
          className="sidebar-link"
          style={sidebarButtonStyle}
          onClick={onHistory}
          type="button"
        >
          <Trophy size={19} />
          My Results
        </button>

        <div className="sidebar-bottom">
          <div className="profile-card">
            <div className="profile-avatar">
              {(user?.name || "U").charAt(0).toUpperCase()}
            </div>
            <div className="profile-details">
              <strong>{user?.name || "Quiz User"}</strong>
              <span>{user?.role || "User"}</span>
            </div>
          </div>

          <button className="dashboard-logout" onClick={onLogout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <div className="header-small">LEARNING SPACE</div>
            <h2>Dashboard</h2>
          </div>

          <div className="header-user">
            <div className="header-avatar">
              {(user?.name || "U").charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{user?.name || "Welcome"}</strong>
              <span>{user?.role || "Student"}</span>
            </div>
          </div>
        </header>

        <section className="dashboard-welcome">
          <div className="welcome-content">
            <div className="welcome-tag">
              <Sparkles size={15} /> YOUR LEARNING JOURNEY
            </div>

            <h1>
              Hello, {user?.name?.split(" ")[0] || "Learner"}!
              <br />
              Ready to test your knowledge?
            </h1>

            <p>
              Challenge yourself with exciting quizzes
              and keep improving every day.
            </p>
          </div>

          <div className="welcome-decoration">🎓</div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple">
              <BookOpen size={22} />
            </div>
            <span>Available Quizzes</span>
            <h2>{quizzes.length}</h2>
            <small>Ready to explore</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">
              <Target size={22} />
            </div>
            <span>Learning Goal</span>
            <h2>100%</h2>
            <small>Keep moving forward</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <CheckCircle size={22} />
            </div>
            <span>Practice Mode</span>
            <h2>Active</h2>
            <small>Start learning today</small>
          </div>
        </section>

        <section className="quiz-section" id="quiz-section">
          <div className="quiz-section-heading">
            <div>
              <h2>Explore Quizzes</h2>
              <p>Choose a quiz and test your skills.</p>
            </div>

            <div className="quiz-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search quizzes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <div className="dashboard-message">
              Loading your quizzes...
            </div>
          ) : error ? (
            <div className="dashboard-error">{error}</div>
          ) : filteredQuizzes.length === 0 ? (
            <div className="empty-quizzes">
              <div className="empty-icon">
                <BookOpen size={30} />
              </div>
              <h3>No quizzes found</h3>
              <p>
                {search
                  ? "Try searching with another title."
                  : "There are no available quizzes right now."}
              </p>
            </div>
          ) : (
            <div className="quiz-grid">
              {filteredQuizzes.map((quiz) => (
                <div className="quiz-card" key={quiz._id}>
                  <div className="quiz-card-top">
                    <div className="quiz-card-icon">
                      <BookOpen size={23} />
                    </div>
                    <span className="quiz-status">Available</span>
                  </div>

                  <h3>{quiz.title}</h3>

                  <p>
                    {quiz.description ||
                      "Test your knowledge with this quiz."}
                  </p>

                  <div className="quiz-meta">
                    <span>
                      <Clock size={15} />
                      {quiz.duration || 0} min
                    </span>
                  </div>

                  <button
                    className="start-quiz-button"
                    onClick={() => onStartQuiz(quiz)}
                  >
                    Explore Quiz <ArrowRight size={17} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <footer className="dashboard-footer">
          © 2026 QuizMaster. Keep learning. Keep growing.
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;

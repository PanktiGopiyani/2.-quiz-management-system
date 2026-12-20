
import { useState } from "react";
import {
  GraduationCap,
  Mail,
  Lock,
  User,
  ArrowRight,
  Eye,
  EyeOff,
  Sparkles
} from "lucide-react";

import api from "./api";
import Dashboard from "./Dashboard";
import QuizAttempt from "./QuizAttempt";
import Results from "./Results";
import ResultsHistory from "./ResultsHistory";
import AdminDashboard from "./AdminDashboard";
import CreateQuiz from "./CreateQuiz";
import ManageQuizzes from "./ManageQuizzes";
import ManageQuestions from "./ManageQuestions";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [loggedIn, setLoggedIn] = useState(
    Boolean(localStorage.getItem("token"))
  );

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const [page, setPage] = useState("home");
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [latestResult, setLatestResult] = useState(null);

  const isAdmin =
    user?.role?.toLowerCase() === "admin";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        const response = await api.post("/login", {
          email,
          password
        });

        const result = response.data;

        const token =
          result.token ||
          result.data?.token ||
          result.accessToken ||
          result.data?.accessToken;

        if (!token) {
          throw new Error("Login response did not contain a token.");
        }

        const userData =
          result.user ||
          result.data?.user ||
          result.data ||
          null;

        localStorage.setItem("token", token);

        if (userData) {
          localStorage.setItem("user", JSON.stringify(userData));
        }

        setUser(userData);
        setLoggedIn(true);
        setPage("home");
        setEmail("");
        setPassword("");
      } else {
        await api.post("/register", {
          name,
          email,
          password
        });

        setMessage("Registration successful! Please sign in.");
        setIsLogin(true);
        setName("");
        setEmail("");
        setPassword("");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } catch (err) {
      console.error("Logout request:", err);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
      setLoggedIn(false);
      setPage("home");
      setIsLogin(true);
    }
  };

  const startQuiz = (quiz) => {
    setSelectedQuiz(quiz);
    setPage("attempt");
  };

  const finishQuiz = (result) => {
    setLatestResult(result);
    setPage("results");
  };

  const goHome = () => {
    setPage("home");
  };

  if (loggedIn) {
    if (page === "attempt") {
      return (
        <QuizAttempt
          quiz={selectedQuiz}
          onBack={goHome}
          onComplete={finishQuiz}
        />
      );
    }

    if (page === "results") {
      return (
        <Results
          result={latestResult}
          quiz={selectedQuiz}
          onBack={goHome}
          onRetry={() => setPage("attempt")}
        />
      );
    }

    if (page === "history") {
      return <ResultsHistory onBack={goHome} />;
    }

    if (isAdmin) {
      if (page === "create") {
        return (
          <CreateQuiz
            onBack={goHome}
            onCreated={() => setPage("manageQuizzes")}
          />
        );
      }

      if (page === "manageQuizzes") {
        return <ManageQuizzes onBack={goHome} />;
      }

      if (page === "manageQuestions") {
        return <ManageQuestions onBack={goHome} />;
      }

      return (
        <AdminDashboard
          user={user}
          onLogout={handleLogout}
          onCreateQuiz={() => setPage("create")}
          onManageQuizzes={() => setPage("manageQuizzes")}
          onManageQuestions={() => setPage("manageQuestions")}
        />
      );
    }

    return (
      <Dashboard
        user={user}
        onLogout={handleLogout}
        onStartQuiz={startQuiz}
        onHistory={() => setPage("history")}
      />
    );
  }

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="brand">
          <div className="brand-icon">
            <GraduationCap size={25} />
          </div>
          <span>
            Quiz<span className="brand-highlight">Master</span>
          </span>
        </div>

        <div className="nav-right">
          <span>
            {isLogin
              ? "New to QuizMaster?"
              : "Already have an account?"}
          </span>

          <button
            className="nav-button"
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage("");
              setError("");
            }}
          >
            {isLogin ? "Create account" : "Sign in"}
          </button>
        </div>
      </nav>

      <main className="main-content">
        <section className="hero-section">
          <div className="hero-badge">
            <Sparkles size={15} />
            Learn. Practice. Achieve.
          </div>

          <h1>
            Knowledge is your
            <span> superpower.</span>
          </h1>

          <p className="hero-description">
            Challenge yourself, test your knowledge, and track
            your progress with an exciting learning experience.
          </p>

          <div className="hero-stats">
            <div>
              <strong>40+</strong>
              <span>Practice questions</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Learning focused</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Learn anytime</span>
            </div>
          </div>

          <div className="floating-card">
            <div className="floating-icon">🏆</div>
            <div>
              <strong>Your next achievement awaits!</strong>
              <p>Keep learning and growing every day.</p>
            </div>
          </div>
        </section>

        <section className="auth-section">
          <div className="auth-card">
            <div className="auth-heading">
              <div className="auth-icon">
                <GraduationCap size={27} />
              </div>

              <h2>
                {isLogin
                  ? "Welcome back!"
                  : "Create your account"}
              </h2>

              <p>
                {isLogin
                  ? "Sign in to continue your learning journey."
                  : "Join us and start your learning journey today."}
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="form-group">
                  <label>Full name</label>
                  <div className="input-wrapper">
                    <User size={19} />
                    <input
                      type="text"
                      placeholder="Enter your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              <div className="form-group">
                <label>Email address</label>
                <div className="input-wrapper">
                  <Mail size={19} />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="input-wrapper">
                  <Lock size={19} />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  <button
                    type="button"
                    className="eye-button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword
                      ? <EyeOff size={19} />
                      : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {isLogin && (
                <div className="form-options">
                  <label className="remember-label">
                    <input type="checkbox" />
                    Remember me
                  </label>
                  <span className="forgot-text">
                    Secure login
                  </span>
                </div>
              )}

              {message && (
                <div className="success-message">
                  {message}
                </div>
              )}

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              <button
                className="submit-button"
                type="submit"
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : isLogin
                    ? "Sign in to your account"
                    : "Create my account"}

                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            <div className="auth-switch">
              {isLogin
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setMessage("");
                  setError("");
                }}
              >
                {isLogin ? "Sign up" : "Sign in"}
              </button>
            </div>

            <div className="secure-note">
              <Lock size={14} />
              Your information is protected and secure.
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        © 2026 QuizMaster. Learn something new every day.
      </footer>
    </div>
  );
}

export default App;

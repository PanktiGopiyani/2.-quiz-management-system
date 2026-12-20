
import { useEffect, useState } from "react";
import { Trophy, Clock, ArrowLeft, RefreshCw, BookOpen } from "lucide-react";
import api from "./api";
import "./ResultsHistory.css";

function ResultsHistory({ onBack }) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const response = await api.get("/results");
        const data = response.data;

        const items =
          data.data?.results ||
          data.data ||
          data.results ||
          [];

        setResults(Array.isArray(items) ? items : []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load your results."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  return (
    <div className="history-page">
      <header className="history-header">
        <button onClick={onBack}>
          <ArrowLeft size={18} /> Dashboard
        </button>
        <strong>QuizMaster</strong>
      </header>

      <main className="history-container">
        <div className="history-heading">
          <div>
            <span>YOUR PERFORMANCE</span>
            <h1>My Results</h1>
            <p>Track your quiz attempts and learning progress.</p>
          </div>
          <div className="history-icon">
            <Trophy size={30} />
          </div>
        </div>

        {loading ? (
          <div className="history-empty">Loading your results...</div>
        ) : error ? (
          <div className="history-empty history-error">{error}</div>
        ) : results.length === 0 ? (
          <div className="history-empty">
            <BookOpen size={38} />
            <h3>No results yet</h3>
            <p>Complete your first quiz to see your results here.</p>
          </div>
        ) : (
          <div className="history-list">
            {results.map((item, index) => {
              const percentage = item.percentage ?? 0;
              const score = item.score ?? 0;
              const total = item.totalQuestions ?? item.total ?? 0;

              return (
                <article className="history-card" key={item._id || index}>
                  <div className="history-card-icon">
                    <BookOpen size={23} />
                  </div>

                  <div className="history-card-info">
                    <h3>
                      {item.quiz?.title ||
                        item.quizTitle ||
                        "Quiz Attempt"}
                    </h3>
                    <p>
                      <Clock size={14} />
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString()
                        : "Completed"}
                    </p>
                  </div>

                  <div className="history-score">
                    <strong>{score}/{total}</strong>
                    <span>Score</span>
                  </div>

                  <div className="history-percentage">
                    <strong>{percentage}%</strong>
                    <span>Percentage</span>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <button
          className="history-refresh"
          onClick={() => window.location.reload()}
        >
          <RefreshCw size={16} /> Refresh Results
        </button>
      </main>
    </div>
  );
}

export default ResultsHistory;

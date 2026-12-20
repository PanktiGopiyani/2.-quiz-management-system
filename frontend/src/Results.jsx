
import { Trophy, CheckCircle, XCircle, CircleHelp, ArrowLeft, RotateCcw } from "lucide-react";
import "./Results.css";

function Results({ result, quiz, onBack, onRetry }) {
  const data = result?.data || result || {};

  const score = data.score ?? 0;
  const total = data.totalQuestions ?? data.total ?? 0;
  const correct = data.correctAnswers ?? data.correct ?? 0;
  const wrong = data.wrongAnswers ?? data.wrong ?? 0;
  const unanswered = data.unanswered ?? Math.max(0, total - correct - wrong);
  const percentage =
    data.percentage ?? (total ? Math.round((correct / total) * 100) : 0);

  return (
    <div className="results-page">
      <header className="results-header">
        <button onClick={onBack}>
          <ArrowLeft size={18} /> Dashboard
        </button>
        <strong>QuizMaster</strong>
      </header>

      <main className="results-container">
        <div className="results-trophy">
          <Trophy size={38} />
        </div>

        <p className="results-label">QUIZ COMPLETED</p>
        <h1>Great effort!</h1>
        <p className="results-subtitle">
          You've completed {quiz?.title || "your quiz"}.
          Here's your performance summary.
        </p>

        <section className="score-card">
          <span>Your Score</span>
          <div className="score-number">
            {score}<small> / {total}</small>
          </div>
          <div className="score-progress">
            <div style={{ width: `${Math.min(100, percentage)}%` }} />
          </div>
          <strong>{percentage}%</strong>
          <p>Overall performance</p>
        </section>

        <section className="result-stats">
          <div className="result-stat correct">
            <CheckCircle size={24} />
            <span>Correct Answers</span>
            <strong>{correct}</strong>
          </div>

          <div className="result-stat wrong">
            <XCircle size={24} />
            <span>Wrong Answers</span>
            <strong>{wrong}</strong>
          </div>

          <div className="result-stat unanswered">
            <CircleHelp size={24} />
            <span>Unanswered</span>
            <strong>{unanswered}</strong>
          </div>
        </section>

        <div className="result-actions">
          <button className="result-primary" onClick={onBack}>
            Back to Dashboard
          </button>
          {onRetry && (
            <button className="result-secondary" onClick={onRetry}>
              <RotateCcw size={17} /> Try Again
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

export default Results;

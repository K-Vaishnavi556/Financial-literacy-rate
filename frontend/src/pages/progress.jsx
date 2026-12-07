import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProgress, clearProgress } from "../api";

function Progress() {
  const navigate = useNavigate();

  const [progress, setProgress] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    try {
      const data = await getProgress();
      setProgress(data);
      setError("");
    } catch (err) {
      setError("Unable to load progress. Please check the backend server.");
    }
  };

  const isCompleted = (topic) =>
    progress.some(
      (item) => item.topic === topic && item.completed === 1
    );

  const budgetingCompleted = isCompleted("Budgeting");
  const savingCompleted = isCompleted("Saving");
  const investingCompleted = isCompleted("Investing");

  const completedCount = [
    budgetingCompleted,
    savingCompleted,
    investingCompleted,
  ].filter(Boolean).length;

  const percentage = Math.round((completedCount / 3) * 100);

  const resetProgress = async () => {
    try {
      await clearProgress();
      setProgress([]);
      setError("");
    } catch (err) {
      setError("Could not reset progress. Please try again.");
    }
  };

  return (
    <div className="progress-page">

      <h1>📊 Your Learning Progress</h1>

      <p>
        Track your progress through the financial literacy topics.
      </p>

      {error && <p>{error}</p>}

      <div className="progress-summary">
        <h2>Overall Progress</h2>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>

        <h3>{percentage}% Completed</h3>

        <p>{completedCount} out of 3 topics completed</p>
      </div>

      <div className="progress-cards">

        <div className="progress-card">
          <div className="progress-icon">💰</div>
          <h2>Budgeting</h2>
          <div className={`status ${budgetingCompleted ? "completed" : "pending"}`}>
            {budgetingCompleted ? "✅ Completed" : "⏳ Not Completed"}
          </div>
        </div>

        <div className="progress-card">
          <div className="progress-icon">🏦</div>
          <h2>Saving</h2>
          <div className={`status ${savingCompleted ? "completed" : "pending"}`}>
            {savingCompleted ? "✅ Completed" : "⏳ Not Completed"}
          </div>
        </div>

        <div className="progress-card">
          <div className="progress-icon">📈</div>
          <h2>Investing</h2>
          <div className={`status ${investingCompleted ? "completed" : "pending"}`}>
            {investingCompleted ? "✅ Completed" : "⏳ Not Completed"}
          </div>
        </div>

      </div>

      <div className="progress-actions">

        <button
          className="dashboard-button"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>

        <button
          className="reset-button"
          onClick={resetProgress}
        >
          🔄 Reset Progress
        </button>

      </div>

    </div>
  );
}

export default Progress;
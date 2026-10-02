import { useNavigate } from "react-router-dom";

function Progress() {
  const navigate = useNavigate();

  const budgetingCompleted =
    localStorage.getItem("budgetingCompleted") === "true";

  const savingCompleted =
    localStorage.getItem("savingCompleted") === "true";

  const investingCompleted =
    localStorage.getItem("investingCompleted") === "true";

  const completedCount = [
    budgetingCompleted,
    savingCompleted,
    investingCompleted,
  ].filter(Boolean).length;

  const percentage = Math.round((completedCount / 3) * 100);

  const resetProgress = () => {
    localStorage.removeItem("budgetingCompleted");
    localStorage.removeItem("savingCompleted");
    localStorage.removeItem("investingCompleted");

    window.location.reload();
  };

  return (
    <div className="progress-page">

      <h1>📊 Your Learning Progress</h1>

      <p>
        Track your progress through the financial literacy topics.
      </p>

      {/* OVERALL PROGRESS */}
      <div className="progress-summary">

        <h2>Overall Progress</h2>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>

        <h3>{percentage}% Completed</h3>

        <p>
          {completedCount} out of 3 topics completed
        </p>

      </div>

      {/* TOPIC PROGRESS */}
      <div className="progress-cards">

        {/* BUDGETING */}
        <div className="progress-card">
          <div className="progress-icon">💰</div>

          <h2>Budgeting</h2>

          {budgetingCompleted ? (
            <div className="status completed">
              ✅ Completed
            </div>
          ) : (
            <div className="status pending">
              ⏳ Not Completed
            </div>
          )}
        </div>

        {/* SAVING */}
        <div className="progress-card">
          <div className="progress-icon">🏦</div>

          <h2>Saving</h2>

          {savingCompleted ? (
            <div className="status completed">
              ✅ Completed
            </div>
          ) : (
            <div className="status pending">
              ⏳ Not Completed
            </div>
          )}
        </div>

        {/* INVESTING */}
        <div className="progress-card">
          <div className="progress-icon">📈</div>

          <h2>Investing</h2>

          {investingCompleted ? (
            <div className="status completed">
              ✅ Completed
            </div>
          ) : (
            <div className="status pending">
              ⏳ Not Completed
            </div>
          )}
        </div>

      </div>

      {/* BUTTONS */}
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
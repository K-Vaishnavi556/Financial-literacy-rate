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

  return (
    <div className="progress-page">

      <h1>📊 Your Learning Progress</h1>

      <p>
        Track your progress through the financial literacy lessons.
      </p>

      {/* Overall Progress */}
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


      {/* Topic Progress */}
      <div className="progress-cards">

        {/* Budgeting */}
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


        {/* Saving */}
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


        {/* Investing */}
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


      <button
        className="dashboard-button"
        onClick={() => navigate("/dashboard")}
      >
        ← Back to Dashboard
      </button>

    </div>
  );
}

export default Progress;
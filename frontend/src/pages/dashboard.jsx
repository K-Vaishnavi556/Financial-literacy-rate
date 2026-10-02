import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const budgetingCompleted =
    localStorage.getItem("budgetingCompleted") === "true";

  const savingCompleted =
    localStorage.getItem("savingCompleted") === "true";

  const investingCompleted =
    localStorage.getItem("investingCompleted") === "true";

  return (
    <div className="dashboard-page">

      <h1>Welcome to Financial Literacy 👋</h1>

      <p className="dashboard-subtitle">
        Learn financial skills step by step and build better money habits.
      </p>

      <div className="welcome-card">
        <h2>🌟 Start Your Financial Journey</h2>
        <p>
          Complete each topic to improve your understanding of money,
          saving and investing.
        </p>
      </div>

      <div className="learning-cards">

        {/* BUDGETING */}
        <div className="learning-card">
          <div className="card-icon">💰</div>

          <h2>1. Budgeting</h2>

          <p>
            Learn how to manage your income,
            expenses and savings effectively.
          </p>

          <div className="topic-progress">
            {budgetingCompleted
              ? "100% Complete"
              : "Not Started"}
          </div>

          {budgetingCompleted ? (
            <>
              <div className="completed">
                ✅ Completed
              </div>

              <button onClick={() => navigate("/language")}>
                Learn Again
              </button>
            </>
          ) : (
            <button onClick={() => navigate("/language")}>
              Start Budgeting
            </button>
          )}
        </div>

        {/* SAVING */}
        <div className="learning-card">
          <div className="card-icon">🏦</div>

          <h2>2. Saving</h2>

          <p>
            Learn how to save money,
            set goals and prepare for future needs.
          </p>

          <div className="topic-progress">
            {savingCompleted
              ? "100% Complete"
              : "Not Started"}
          </div>

          {savingCompleted ? (
            <>
              <div className="completed">
                ✅ Completed
              </div>

              <button onClick={() => navigate("/saving")}>
                Learn Again
              </button>
            </>
          ) : budgetingCompleted ? (
            <button onClick={() => navigate("/saving")}>
              Start Saving
            </button>
          ) : (
            <button
              className="locked-button"
              disabled
            >
              🔒 Complete Budgeting First
            </button>
          )}
        </div>

        {/* INVESTING */}
        <div className="learning-card">
          <div className="card-icon">📈</div>

          <h2>3. Investing</h2>

          <p>
            Understand investment basics,
            risks and long-term financial growth.
          </p>

          <div className="topic-progress">
            {investingCompleted
              ? "100% Complete"
              : "Not Started"}
          </div>

          {investingCompleted ? (
            <>
              <div className="completed">
                ✅ Completed
              </div>

              <button onClick={() => navigate("/investing")}>
                Learn Again
              </button>
            </>
          ) : savingCompleted ? (
            <button onClick={() => navigate("/investing")}>
              Start Investing
            </button>
          ) : (
            <button
              className="locked-button"
              disabled
            >
              🔒 Complete Saving First
            </button>
          )}
        </div>

      </div>

      <div className="dashboard-actions">
        <button onClick={() => navigate("/progress")}>
          📊 View My Progress
        </button>
      </div>

    </div>
  );
}

export default Dashboard;
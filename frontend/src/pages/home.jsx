import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div className="home-card">

        <div className="home-icon">💰</div>

        <h1>Financial Literacy</h1>

        <h2>Learn. Save. Grow.</h2>

        <p className="home-main-text">
          Build smart financial habits for a better future.
        </p>

        <p className="home-description">
          Learn budgeting, saving and investing through
          simple lessons, real-world examples and quizzes.
        </p>

        <button
          className="start-button"
          onClick={() => navigate("/dashboard")}
        >
          🚀 Start Learning
        </button>

      </div>
    </div>
  );
}

export default Home;
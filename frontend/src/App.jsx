import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate
} from "react-router-dom";

import Home from "./pages/home";
import Dashboard from "./pages/dashboard";
import Language from "./pages/language";
import Lesson from "./pages/lesson";
import Quiz from "./pages/quiz";
import Result from "./pages/result";
import Saving from "./pages/saving";
import SavingQuiz from "./pages/savingQuiz";
import Investing from "./pages/investing";
import InvestingQuiz from "./pages/investingQuiz";
import Progress from "./pages/progress";
function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">

      <div
        className="navbar-logo"
        onClick={() => navigate("/")}
      >
        💰 Financial Literacy
      </div>

      <div className="navbar-links">

        <button onClick={() => navigate("/")}>
          Home
        </button>

        <button onClick={() => navigate("/dashboard")}>
          Dashboard
        </button>

        <button onClick={() => navigate("/progress")}>
          Progress
        </button>

      </div>

    </nav>
  );
}
function App() {
  return (
    <BrowserRouter>
     <Navbar />
      <Routes>

        {/* FRONT PAGE */}
        <Route path="/" element={<Home />} />

        {/* DASHBOARD */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* LANGUAGE */}
        <Route path="/language" element={<Language />} />

        {/* LESSON */}
        <Route path="/lesson" element={<Lesson />} />

        {/* QUIZ */}
        <Route path="/quiz" element={<Quiz />} />

        {/* RESULT */}
        <Route path="/result" element={<Result />} />
        <Route path="/saving" element={<Saving />} />
        <Route path="/saving-quiz" element={<SavingQuiz />} />
        <Route path="/investing" element={<Investing />} />
        <Route path="/progress" element={<Progress />} />
        <Route
  path="/investing-quiz"
  element={<InvestingQuiz />}
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
import { useLocation, useNavigate } from "react-router-dom";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const language =
    localStorage.getItem("language") || "English";

  const score = location.state?.score ?? 0;
  const total = location.state?.total ?? 10;

  const percentage = Math.round((score / total) * 100);

  const content = {
    English: {
      title: "Quiz Completed!",
      scoreTitle: "Your Score",
      dashboard: "🏠 Back to Dashboard",
      progress: "📊 View My Progress",
      excellent: "🎉 Excellent! You have a strong understanding.",
      good: "👍 Good job! Keep learning and improving.",
      practice: "📚 Keep practicing and review the lessons again.",
    },

    Kannada: {
      title: "ರಸಪ್ರಶ್ನೆ ಪೂರ್ಣಗೊಂಡಿದೆ!",
      scoreTitle: "ನಿಮ್ಮ ಅಂಕ",
      dashboard: "🏠 ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ",
      progress: "📊 ನನ್ನ ಪ್ರಗತಿಯನ್ನು ನೋಡಿ",
      excellent: "🎉 ಅತ್ಯುತ್ತಮ! ನಿಮಗೆ ಉತ್ತಮ ತಿಳುವಳಿಕೆ ಇದೆ.",
      good: "👍 ಉತ್ತಮ ಕೆಲಸ! ಕಲಿಯುವುದನ್ನು ಮುಂದುವರಿಸಿ.",
      practice: "📚 ಅಭ್ಯಾಸವನ್ನು ಮುಂದುವರಿಸಿ ಮತ್ತು ಪಾಠಗಳನ್ನು ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ.",
    },

    Hindi: {
      title: "क्विज़ पूरा हुआ!",
      scoreTitle: "आपका स्कोर",
      dashboard: "🏠 डैशबोर्ड पर वापस जाएँ",
      progress: "📊 मेरी प्रगति देखें",
      excellent: "🎉 बहुत बढ़िया! आपको अच्छी समझ है।",
      good: "👍 अच्छा काम! सीखना जारी रखें।",
      practice: "📚 अभ्यास करते रहें और पाठों को दोबारा देखें।",
    },

    Telugu: {
      title: "క్విజ్ పూర్తయింది!",
      scoreTitle: "మీ స్కోర్",
      dashboard: "🏠 డ్యాష్‌బోర్డ్‌కు తిరిగి వెళ్లండి",
      progress: "📊 నా ప్రగతిని చూడండి",
      excellent: "🎉 అద్భుతం! మీకు మంచి అవగాహన ఉంది.",
      good: "👍 మంచి పని! నేర్చుకోవడం కొనసాగించండి.",
      practice: "📚 సాధన కొనసాగించి పాఠాలను మళ్లీ చూడండి.",
    },
  };

  const resultText =
    content[language] || content.English;

  let message = "";

  if (percentage >= 80) {
    message = resultText.excellent;
  } else if (percentage >= 50) {
    message = resultText.good;
  } else {
    message = resultText.practice;
  }

  return (
    <div className="result-page">

      <div className="result-card">

        <div className="result-icon">
          🏆
        </div>

        <h1>
          {resultText.title}
        </h1>

        <p className="result-message">
          {message}
        </p>

        <div className="score-box">

          <h2>
            {resultText.scoreTitle}
          </h2>

          <div className="score">
            {score} / {total}
          </div>

          <p>
            {percentage}%
          </p>

        </div>

        <div className="result-actions">

          <button
            className="result-dashboard-button"
            onClick={() => navigate("/dashboard")}
          >
            {resultText.dashboard}
          </button>

          <button
            className="result-progress-button"
            onClick={() => navigate("/progress")}
          >
            {resultText.progress}
          </button>

        </div>

      </div>

    </div>
  );
}

export default Result;
import { useNavigate } from "react-router-dom";

function Language() {
  const navigate = useNavigate();

  const selectLanguage = (language) => {
    localStorage.setItem("language", language);
    navigate("/lesson");
  };

  return (
    <div className="language-page">

      <div className="language-card">

        <div className="language-icon">🌐</div>

        <h1>Choose Your Language</h1>

        <p className="language-subtitle">
          Select your preferred language to continue learning.
        </p>

        <div className="language-options">

          <div
            className="language-option"
            onClick={() => selectLanguage("English")}
          >
            <div className="language-emoji">🇬🇧</div>

            <div className="language-text">
              <strong>English</strong>
              <small>Learn in English</small>
            </div>

            <div className="language-arrow">→</div>
          </div>

          <div
            className="language-option"
            onClick={() => selectLanguage("Kannada")}
          >
            <div className="language-emoji">ಕ</div>

            <div className="language-text">
              <strong>ಕನ್ನಡ</strong>
              <small>ಕನ್ನಡದಲ್ಲಿ ಕಲಿಯಿರಿ</small>
            </div>

            <div className="language-arrow">→</div>
          </div>

          <div
            className="language-option"
            onClick={() => selectLanguage("Hindi")}
          >
            <div className="language-emoji">ह</div>

            <div className="language-text">
              <strong>हिन्दी</strong>
              <small>हिंदी में सीखें</small>
            </div>

            <div className="language-arrow">→</div>
          </div>

          <div
            className="language-option"
            onClick={() => selectLanguage("Telugu")}
          >
            <div className="language-emoji">త</div>

            <div className="language-text">
              <strong>తెలుగు</strong>
              <small>తెలుగులో నేర్చుకోండి</small>
            </div>

            <div className="language-arrow">→</div>
          </div>

        </div>

        <p className="language-note">
          💡 You can choose your language before starting the lesson.
        </p>

      </div>

    </div>
  );
}

export default Language;
import { useNavigate } from "react-router-dom";

function Investing() {
  const navigate = useNavigate();

  const language = localStorage.getItem("language") || "English";

  const content = {
    English: {
      title: "Complete Guide to Investing",
      intro:
        "Investing means putting money into something with the goal of growing its value over time.",

      sections: [
        {
          icon: "📈",
          title: "1. What is Investing?",
          text:
            "Investing means using money to buy an asset or financial product that may increase in value or generate returns over time.",
          points: [
            "Investing is different from saving.",
            "Investments can grow over time.",
            "Different investments have different levels of risk.",
            "Always understand an investment before choosing it."
          ],
          example:
            "For example, a person may invest money in a mutual fund with the aim of growing their money over several years."
        },
        {
          icon: "🎯",
          title: "2. Set an Investment Goal",
          text:
            "Before investing, it is useful to understand why you are investing and how long you plan to keep the money invested.",
          points: [
            "Identify your financial goal.",
            "Decide how long you can invest.",
            "Think about how much money you can invest.",
            "Review your goal regularly."
          ],
          example:
            "Someone may invest for a long-term goal such as higher education or another future expense."
        },
        {
          icon: "⚖️",
          title: "3. Understand Risk and Return",
          text:
            "Investments can have different levels of risk. Generally, investments with higher potential returns can also involve greater risk.",
          points: [
            "Understand the risks before investing.",
            "Do not assume every investment will make money.",
            "Learn about the investment product.",
            "Consider your financial goals and situation."
          ],
          example:
            "The value of some investments can go up or down, so investors should understand that returns are not guaranteed."
        },
        {
          icon: "🌱",
          title: "4. Start With Knowledge",
          text:
            "Learning the basics before investing can help you make informed financial decisions.",
          points: [
            "Learn basic financial terms.",
            "Understand how the investment works.",
            "Compare different options.",
            "Avoid making decisions only because of advertisements or promises."
          ],
          example:
            "A beginner can first learn about savings, mutual funds, shares and other financial products before making investment decisions."
        },
        {
          icon: "🧺",
          title: "5. Diversification",
          text:
            "Diversification means spreading money across different investments instead of putting everything into one investment.",
          points: [
            "Avoid putting all your money in one investment.",
            "Understand how different investments behave.",
            "Consider spreading risk.",
            "Review your investments regularly."
          ],
          example:
            "Instead of putting all investment money into one company, an investor may choose a diversified investment option."
        }
      ],

      quizTitle: "🎓 Ready for the Investing Quiz?",
      quizText:
        "You have completed the investing lesson. Test what you have learned.",
      quizButton: "Start Investing Quiz"
    },

    Kannada: {
      title: "ಹೂಡಿಕೆಯ ಸಂಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ",
      intro:
        "ಹೂಡಿಕೆ ಎಂದರೆ ಕಾಲಕ್ರಮೇಣ ಹಣದ ಮೌಲ್ಯವನ್ನು ಹೆಚ್ಚಿಸುವ ಉದ್ದೇಶದಿಂದ ಹಣವನ್ನು ಒಂದು ಆಸ್ತಿ ಅಥವಾ ಹಣಕಾಸಿನ ಉತ್ಪನ್ನದಲ್ಲಿ ಬಳಸುವುದು.",

      sections: [
        {
          icon: "📈",
          title: "1. ಹೂಡಿಕೆ ಎಂದರೇನು?",
          text:
            "ಹಣವನ್ನು ಭವಿಷ್ಯದಲ್ಲಿ ಬೆಳೆಯುವ ಅಥವಾ ಆದಾಯ ನೀಡುವ ಸಾಧ್ಯತೆ ಇರುವ ಆಸ್ತಿ ಅಥವಾ ಹಣಕಾಸಿನ ಉತ್ಪನ್ನದಲ್ಲಿ ಬಳಸುವುದನ್ನು ಹೂಡಿಕೆ ಎಂದು ಕರೆಯಬಹುದು.",
          points: [
            "ಹೂಡಿಕೆ ಮತ್ತು ಉಳಿತಾಯ ಒಂದೇ ಅಲ್ಲ.",
            "ಹೂಡಿಕೆಗಳು ಕಾಲಕ್ರಮೇಣ ಬೆಳೆಯಬಹುದು.",
            "ವಿವಿಧ ಹೂಡಿಕೆಗಳಿಗೆ ವಿವಿಧ ಮಟ್ಟದ ಅಪಾಯಗಳಿರುತ್ತವೆ.",
            "ಹೂಡಿಕೆ ಮಾಡುವ ಮೊದಲು ಅದರ ಬಗ್ಗೆ ತಿಳಿದುಕೊಳ್ಳಿ."
          ],
          example:
            "ಉದಾಹರಣೆಗೆ, ಹಲವು ವರ್ಷಗಳ ಕಾಲ ಹಣವನ್ನು ಬೆಳೆಸುವ ಉದ್ದೇಶದಿಂದ ಒಬ್ಬ ವ್ಯಕ್ತಿ ಮ್ಯೂಚುವಲ್ ಫಂಡ್‌ನಲ್ಲಿ ಹೂಡಿಕೆ ಮಾಡಬಹುದು."
        },
        {
          icon: "🎯",
          title: "2. ಹೂಡಿಕೆಯ ಗುರಿಯನ್ನು ಹೊಂದಿಸಿ",
          text:
            "ಹೂಡಿಕೆ ಮಾಡುವ ಮೊದಲು ಏಕೆ ಹೂಡಿಕೆ ಮಾಡುತ್ತಿದ್ದೀರಿ ಮತ್ತು ಎಷ್ಟು ಕಾಲ ಹಣವನ್ನು ಹೂಡಿಕೆಯಲ್ಲಿ ಇಡಲು ಬಯಸುತ್ತೀರಿ ಎಂಬುದನ್ನು ತಿಳಿದುಕೊಳ್ಳುವುದು ಉಪಯುಕ್ತವಾಗಿದೆ.",
          points: [
            "ನಿಮ್ಮ ಹಣಕಾಸಿನ ಗುರಿಯನ್ನು ಗುರುತಿಸಿ.",
            "ಎಷ್ಟು ಕಾಲ ಹೂಡಿಕೆ ಮಾಡಬಹುದು ಎಂದು ನಿರ್ಧರಿಸಿ.",
            "ಎಷ್ಟು ಹಣ ಹೂಡಿಕೆ ಮಾಡಬಹುದು ಎಂದು ಯೋಚಿಸಿ.",
            "ನಿಮ್ಮ ಗುರಿಯನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ."
          ],
          example:
            "ಉನ್ನತ ಶಿಕ್ಷಣ ಅಥವಾ ಭವಿಷ್ಯದ ಖರ್ಚಿಗಾಗಿ ಒಬ್ಬ ವ್ಯಕ್ತಿ ದೀರ್ಘಕಾಲದ ಹೂಡಿಕೆಯನ್ನು ಮಾಡಬಹುದು."
        },
        {
          icon: "⚖️",
          title: "3. ಅಪಾಯ ಮತ್ತು ಆದಾಯವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ",
          text:
            "ಹೂಡಿಕೆಗಳಲ್ಲಿ ವಿವಿಧ ಮಟ್ಟದ ಅಪಾಯಗಳಿರುತ್ತವೆ. ಸಾಮಾನ್ಯವಾಗಿ ಹೆಚ್ಚಿನ ಆದಾಯದ ಸಾಧ್ಯತೆ ಇರುವ ಹೂಡಿಕೆಗಳಲ್ಲಿ ಹೆಚ್ಚಿನ ಅಪಾಯವೂ ಇರಬಹುದು.",
          points: [
            "ಹೂಡಿಕೆ ಮಾಡುವ ಮೊದಲು ಅಪಾಯವನ್ನು ತಿಳಿದುಕೊಳ್ಳಿ.",
            "ಪ್ರತಿ ಹೂಡಿಕೆಯೂ ಲಾಭ ನೀಡುತ್ತದೆ ಎಂದು ಭಾವಿಸಬೇಡಿ.",
            "ಹೂಡಿಕೆಯ ಬಗ್ಗೆ ತಿಳಿದುಕೊಳ್ಳಿ.",
            "ನಿಮ್ಮ ಹಣಕಾಸಿನ ಗುರಿಗಳನ್ನು ಪರಿಗಣಿಸಿ."
          ],
          example:
            "ಕೆಲವು ಹೂಡಿಕೆಗಳ ಮೌಲ್ಯ ಹೆಚ್ಚಾಗಬಹುದು ಅಥವಾ ಕಡಿಮೆಯಾಗಬಹುದು. ಆದ್ದರಿಂದ ಆದಾಯ ಖಚಿತವಲ್ಲ ಎಂಬುದನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಬೇಕು."
        },
        {
          icon: "🌱",
          title: "4. ಜ್ಞಾನದಿಂದ ಪ್ರಾರಂಭಿಸಿ",
          text:
            "ಹೂಡಿಕೆ ಮಾಡುವ ಮೊದಲು ಮೂಲಭೂತ ವಿಷಯಗಳನ್ನು ಕಲಿಯುವುದು ಉತ್ತಮ ಹಣಕಾಸಿನ ನಿರ್ಧಾರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
          points: [
            "ಮೂಲಭೂತ ಹಣಕಾಸಿನ ಪದಗಳನ್ನು ಕಲಿಯಿರಿ.",
            "ಹೂಡಿಕೆ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ಎಂಬುದನ್ನು ತಿಳಿಯಿರಿ.",
            "ವಿವಿಧ ಆಯ್ಕೆಗಳನ್ನು ಹೋಲಿಸಿ.",
            "ಜಾಹೀರಾತುಗಳ ಆಧಾರದ ಮೇಲೆ ಮಾತ್ರ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಬೇಡಿ."
          ],
          example:
            "ಆರಂಭಿಕರು ಉಳಿತಾಯ, ಮ್ಯೂಚುವಲ್ ಫಂಡ್‌ಗಳು, ಷೇರುಗಳು ಮತ್ತು ಇತರ ಹಣಕಾಸಿನ ಉತ್ಪನ್ನಗಳ ಬಗ್ಗೆ ಮೊದಲು ಕಲಿಯಬಹುದು."
        },
        {
          icon: "🧺",
          title: "5. ವೈವಿಧ್ಯೀಕರಣ",
          text:
            "ವೈವಿಧ್ಯೀಕರಣ ಎಂದರೆ ಎಲ್ಲಾ ಹಣವನ್ನು ಒಂದೇ ಹೂಡಿಕೆಯಲ್ಲಿ ಇಡುವ ಬದಲು ವಿವಿಧ ಹೂಡಿಕೆಗಳಲ್ಲಿ ಹಂಚುವುದು.",
          points: [
            "ಎಲ್ಲಾ ಹಣವನ್ನು ಒಂದೇ ಹೂಡಿಕೆಯಲ್ಲಿ ಇಡಬೇಡಿ.",
            "ವಿವಿಧ ಹೂಡಿಕೆಗಳು ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ ಎಂದು ತಿಳಿಯಿರಿ.",
            "ಅಪಾಯವನ್ನು ಹಂಚಿಕೊಳ್ಳುವುದನ್ನು ಪರಿಗಣಿಸಿ.",
            "ನಿಮ್ಮ ಹೂಡಿಕೆಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ."
          ],
          example:
            "ಒಂದೇ ಕಂಪನಿಯಲ್ಲಿ ಎಲ್ಲಾ ಹಣವನ್ನು ಹೂಡಿಕೆ ಮಾಡುವ ಬದಲು ವೈವಿಧ್ಯಮಯ ಹೂಡಿಕೆ ಆಯ್ಕೆಯನ್ನು ಬಳಸಬಹುದು."
        }
      ],

      quizTitle: "🎓 ಹೂಡಿಕೆಯ ರಸಪ್ರಶ್ನೆಗೆ ಸಿದ್ಧರಿದ್ದೀರಾ?",
      quizText:
        "ನೀವು ಹೂಡಿಕೆಯ ಪಾಠವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ. ಈಗ ನೀವು ಕಲಿತದ್ದನ್ನು ಪರೀಕ್ಷಿಸಿ.",
      quizButton: "ಹೂಡಿಕೆಯ ರಸಪ್ರಶ್ನೆ ಪ್ರಾರಂಭಿಸಿ"
    }
  };

  const lesson = content[language] || content.English;

  return (
    
    <div className="investing-lesson">

      <div className="lesson-header">
        <div className="lesson-icon">📈</div>

        <h1>{lesson.title}</h1>

        <p>{lesson.intro}</p>
      </div>

      {lesson.sections.map((section, index) => (
        <div className="lesson-section" key={index}>

          <div className="section-icon">
            {section.icon}
          </div>

          <div className="section-content">

            <h2>{section.title}</h2>

            <div className="lesson-paragraph">
              <h3>
                📖{" "}
                {language === "Kannada"
                  ? "ವಿವರಣೆ"
                  : "Explanation"}
              </h3>

              <p>{section.text}</p>
            </div>

            <div className="lesson-points">
              <h3>
                📌{" "}
                {language === "Kannada"
                  ? "ಪ್ರಮುಖ ಅಂಶಗಳು"
                  : "Important Points"}
              </h3>

              <ul>
                {section.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="real-example">
              <h3>
                🌍{" "}
                {language === "Kannada"
                  ? "ನೈಜ ಜೀವನದ ಉದಾಹರಣೆ"
                  : "Real-World Example"}
              </h3>

              <p>{section.example}</p>
            </div>

          </div>
        </div>
      ))}

      <div className="quiz-start">

        <h2>{lesson.quizTitle}</h2>

        <p>{lesson.quizText}</p>

        <button onClick={() => navigate("/investing-quiz")}>
          {lesson.quizButton}
        </button>

      </div>

    </div>
  );
}

export default Investing;
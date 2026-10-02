import { useNavigate } from "react-router-dom";

function Saving() {
  const navigate = useNavigate();

  const language = localStorage.getItem("language") || "English";

  const content = {
    English: {
      title: "Complete Guide to Saving",
      intro:
        "Saving means keeping some of your money aside for future needs, goals and unexpected expenses.",

      sections: [
        {
          icon: "💰",
          title: "1. What is Saving?",
          text:
            "Saving means not spending all the money you receive. Instead, you keep some money aside for future needs. Developing a regular saving habit can help you prepare for planned expenses.",
          points: [
            "Save a part of your available money.",
            "Set a clear saving goal.",
            "Avoid spending all your money immediately.",
            "Track your savings regularly."
          ],
          example:
            "If you receive ₹5,000 and keep ₹1,000 aside, that ₹1,000 becomes your savings."
        },

        {
          icon: "🎯",
          title: "2. Set a Saving Goal",
          text:
            "A saving goal tells you what you are saving for. Having a clear goal can make it easier to plan how much money you want to keep aside.",
          points: [
            "Choose something you want to save for.",
            "Decide how much money you need.",
            "Set a target amount.",
            "Track your progress."
          ],
          example:
            "If you want to save ₹2,000 for a course, you can save smaller amounts regularly until you reach the target."
        },

        {
          icon: "📊",
          title: "3. Track Your Savings",
          text:
            "Tracking your savings helps you understand whether you are moving towards your goal. You can write down the amount saved every week or month.",
          points: [
            "Record every saving amount.",
            "Check your progress regularly.",
            "Compare your savings with your goal.",
            "Adjust your plan when necessary."
          ],
          example:
            "Saving ₹250 every week will help you see how your savings grow over time."
        },

        {
          icon: "🏦",
          title: "4. Emergency Savings",
          text:
            "Emergency savings are money kept aside for unexpected expenses. The amount needed can be different for each person depending on their situation.",
          points: [
            "Keep some money for unexpected needs.",
            "Do not use emergency savings for unnecessary purchases.",
            "Add to the fund regularly.",
            "Review your emergency savings from time to time."
          ],
          example:
            "If an unexpected expense occurs, money kept aside can help you handle that expense without disturbing your regular budget."
        },

        {
          icon: "🛒",
          title: "5. Avoid Unplanned Spending",
          text:
            "Unplanned purchases can make it harder to reach your saving goals. Before buying something, think about whether it is necessary and whether it fits your budget.",
          points: [
            "Think before buying.",
            "Compare needs and wants.",
            "Check your budget.",
            "Avoid unnecessary purchases."
          ],
          example:
            "If you planned to save ₹1,000 but spend that money on an unnecessary purchase, you may fall behind your saving goal."
        }
      ],

      quizTitle: "🎓 Ready for the Saving Quiz?",
      quizText:
        "You have completed the saving lesson. Test what you have learned.",
      quizButton: "Start Saving Quiz"
    },

    Kannada: {
      title: "ಉಳಿತಾಯದ ಸಂಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ",
      intro:
        "ಉಳಿತಾಯ ಎಂದರೆ ಭವಿಷ್ಯದ ಅಗತ್ಯಗಳು, ಗುರಿಗಳು ಮತ್ತು ಅನಿರೀಕ್ಷಿತ ಖರ್ಚುಗಳಿಗಾಗಿ ನಿಮ್ಮ ಹಣದ ಒಂದು ಭಾಗವನ್ನು ಉಳಿಸುವುದು.",

      sections: [
        {
          icon: "💰",
          title: "1. ಉಳಿತಾಯ ಎಂದರೇನು?",
          text:
            "ನೀವು ಪಡೆಯುವ ಎಲ್ಲಾ ಹಣವನ್ನು ಖರ್ಚು ಮಾಡದೆ ಅದರ ಒಂದು ಭಾಗವನ್ನು ಭವಿಷ್ಯಕ್ಕಾಗಿ ಉಳಿಸುವುದೇ ಉಳಿತಾಯ.",
          points: [
            "ಲಭ್ಯವಿರುವ ಹಣದ ಒಂದು ಭಾಗವನ್ನು ಉಳಿಸಿ.",
            "ಸ್ಪಷ್ಟವಾದ ಉಳಿತಾಯ ಗುರಿಯನ್ನು ಹೊಂದಿರಿ.",
            "ಎಲ್ಲಾ ಹಣವನ್ನು ತಕ್ಷಣ ಖರ್ಚು ಮಾಡಬೇಡಿ.",
            "ಉಳಿತಾಯವನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ."
          ],
          example:
            "ನಿಮಗೆ ₹5,000 ಬಂದರೆ ₹1,000 ಅನ್ನು ಉಳಿಸಿದರೆ ಆ ₹1,000 ನಿಮ್ಮ ಉಳಿತಾಯವಾಗುತ್ತದೆ."
        },
        {
          icon: "🎯",
          title: "2. ಉಳಿತಾಯದ ಗುರಿ ಹೊಂದಿಸಿ",
          text:
            "ನೀವು ಏಕೆ ಹಣ ಉಳಿಸುತ್ತಿದ್ದೀರಿ ಎಂಬುದನ್ನು ಗುರಿ ಸ್ಪಷ್ಟಪಡಿಸುತ್ತದೆ. ಗುರಿ ಇದ್ದರೆ ಎಷ್ಟು ಹಣ ಉಳಿಸಬೇಕು ಎಂಬುದನ್ನು ಯೋಜಿಸಬಹುದು.",
          points: [
            "ಉಳಿತಾಯ ಮಾಡಲು ಒಂದು ಗುರಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
            "ಎಷ್ಟು ಹಣ ಬೇಕು ಎಂದು ನಿರ್ಧರಿಸಿ.",
            "ಗುರಿಯ ಮೊತ್ತವನ್ನು ನಿಗದಿಪಡಿಸಿ.",
            "ನಿಮ್ಮ ಪ್ರಗತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ."
          ],
          example:
            "ಒಂದು ಕೋರ್ಸ್‌ಗಾಗಿ ₹2,000 ಬೇಕಿದ್ದರೆ, ಸ್ವಲ್ಪ ಸ್ವಲ್ಪವಾಗಿ ಹಣ ಉಳಿಸಿ ಗುರಿಯನ್ನು ತಲುಪಬಹುದು."
        },
        {
          icon: "📊",
          title: "3. ನಿಮ್ಮ ಉಳಿತಾಯವನ್ನು ದಾಖಲಿಸಿ",
          text:
            "ಉಳಿತಾಯವನ್ನು ದಾಖಲಿಸುವುದರಿಂದ ನಿಮ್ಮ ಗುರಿಯ ಕಡೆಗೆ ಎಷ್ಟು ಪ್ರಗತಿ ಸಾಧಿಸಿದ್ದೀರಿ ಎಂಬುದು ತಿಳಿಯುತ್ತದೆ.",
          points: [
            "ಪ್ರತಿ ಉಳಿತಾಯದ ಮೊತ್ತವನ್ನು ದಾಖಲಿಸಿ.",
            "ನಿಯಮಿತವಾಗಿ ಪ್ರಗತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
            "ಉಳಿತಾಯವನ್ನು ಗುರಿಯೊಂದಿಗೆ ಹೋಲಿಸಿ.",
            "ಅಗತ್ಯವಿದ್ದರೆ ಯೋಜನೆಯನ್ನು ಬದಲಿಸಿ."
          ],
          example:
            "ಪ್ರತಿ ವಾರ ₹250 ಉಳಿಸಿದರೆ ನಿಮ್ಮ ಉಳಿತಾಯ ಹೇಗೆ ಹೆಚ್ಚುತ್ತಿದೆ ಎಂಬುದನ್ನು ನೋಡಬಹುದು."
        },
        {
          icon: "🏦",
          title: "4. ತುರ್ತು ಉಳಿತಾಯ",
          text:
            "ಅನಿರೀಕ್ಷಿತ ಖರ್ಚುಗಳಿಗಾಗಿ ಪ್ರತ್ಯೇಕವಾಗಿ ಇಡುವ ಹಣವನ್ನು ತುರ್ತು ಉಳಿತಾಯ ಎಂದು ಕರೆಯಬಹುದು.",
          points: [
            "ಅನಿರೀಕ್ಷಿತ ಅಗತ್ಯಗಳಿಗಾಗಿ ಹಣ ಉಳಿಸಿ.",
            "ಅನಗತ್ಯ ಖರ್ಚುಗಳಿಗೆ ಅದನ್ನು ಬಳಸಬೇಡಿ.",
            "ನಿಯಮಿತವಾಗಿ ಹಣ ಸೇರಿಸಿ.",
            "ತುರ್ತು ಉಳಿತಾಯವನ್ನು ಪರಿಶೀಲಿಸಿ."
          ],
          example:
            "ಅನಿರೀಕ್ಷಿತ ಖರ್ಚು ಬಂದಾಗ ಉಳಿಸಿದ ಹಣವು ಆ ಖರ್ಚನ್ನು ನಿರ್ವಹಿಸಲು ಸಹಾಯ ಮಾಡಬಹುದು."
        },
        {
          icon: "🛒",
          title: "5. ಯೋಜನೆ ಇಲ್ಲದ ಖರ್ಚನ್ನು ತಪ್ಪಿಸಿ",
          text:
            "ಯೋಜನೆ ಇಲ್ಲದೆ ಮಾಡುವ ಖರೀದಿಗಳು ಉಳಿತಾಯದ ಗುರಿಯನ್ನು ತಲುಪುವುದನ್ನು ಕಷ್ಟಪಡಿಸಬಹುದು.",
          points: [
            "ಖರೀದಿಸುವ ಮೊದಲು ಯೋಚಿಸಿ.",
            "ಅಗತ್ಯ ಮತ್ತು ಆಸೆಗಳನ್ನು ಹೋಲಿಸಿ.",
            "ನಿಮ್ಮ ಬಜೆಟ್ ಪರಿಶೀಲಿಸಿ.",
            "ಅನಗತ್ಯ ಖರೀದಿಗಳನ್ನು ತಪ್ಪಿಸಿ."
          ],
          example:
            "₹1,000 ಉಳಿಸಬೇಕೆಂದು ಯೋಜಿಸಿ ಅದನ್ನು ಅನಗತ್ಯ ವಸ್ತುವಿಗೆ ಖರ್ಚು ಮಾಡಿದರೆ ನಿಮ್ಮ ಉಳಿತಾಯದ ಗುರಿ ತಡವಾಗಬಹುದು."
        }
      ],

      quizTitle: "🎓 ಉಳಿತಾಯದ ರಸಪ್ರಶ್ನೆಗೆ ಸಿದ್ಧರಿದ್ದೀರಾ?",
      quizText:
        "ನೀವು ಉಳಿತಾಯದ ಪಾಠವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ. ಈಗ ನೀವು ಕಲಿತದ್ದನ್ನು ಪರೀಕ್ಷಿಸಿ.",
      quizButton: "ಉಳಿತಾಯದ ರಸಪ್ರಶ್ನೆ ಪ್ರಾರಂಭಿಸಿ"
    }
  };

  const lesson = content[language] || content.English;

  return (
    <div className="saving-lesson">

      <div className="lesson-header">
        <div className="lesson-icon">🏦</div>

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
              <h3>📖 {language === "Kannada" ? "ವಿವರಣೆ" : "Explanation"}</h3>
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

        <button onClick={() => navigate("/saving-quiz")}>
          {lesson.quizButton}
        </button>

      </div>

    </div>
  );
}

export default Saving;
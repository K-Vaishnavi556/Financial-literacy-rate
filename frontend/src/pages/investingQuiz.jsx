import { useState } from "react";
import { useNavigate } from "react-router-dom";

function InvestingQuiz() {
  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  const language = localStorage.getItem("language") || "English";

  const content = {
    English: {
      title: "Investing Quiz",
      question: "Question",
      next: "Next Question",
      finish: "Finish Quiz",

      questions: [
        {
          question: "What is investing?",
          options: [
            "Putting money into something with the aim of growing its value",
            "Spending all your money",
            "Keeping money without any purpose",
            "Borrowing money",
          ],
          answer: 0,
        },
        {
          question: "Why do people invest money?",
          options: [
            "To potentially grow their money over time",
            "To spend all their money",
            "To avoid financial planning",
            "To increase unnecessary expenses",
          ],
          answer: 0,
        },
        {
          question: "What should you understand before investing?",
          options: [
            "The risks and how the investment works",
            "Only the advertisement",
            "Only the expected profit",
            "Nothing about the investment",
          ],
          answer: 0,
        },
        {
          question: "What is investment risk?",
          options: [
            "The possibility that an investment may lose value",
            "A guaranteed profit",
            "Free money",
            "A type of saving",
          ],
          answer: 0,
        },
        {
          question: "What is diversification?",
          options: [
            "Spreading money across different investments",
            "Putting all money into one investment",
            "Spending all savings",
            "Avoiding all financial planning",
          ],
          answer: 0,
        },
        {
          question: "Why is an investment goal useful?",
          options: [
            "It helps you decide why and how long you want to invest",
            "It encourages unnecessary spending",
            "It removes all investment risk",
            "It guarantees profit",
          ],
          answer: 0,
        },
        {
          question: "Which statement about investment returns is correct?",
          options: [
            "Returns are not always guaranteed",
            "Every investment always gives profit",
            "Loss is impossible",
            "All investments have the same return",
          ],
          answer: 0,
        },
        {
          question: "What should a beginner do before investing?",
          options: [
            "Learn the basics and understand the investment",
            "Invest without learning",
            "Follow every advertisement",
            "Borrow money immediately",
          ],
          answer: 0,
        },
        {
          question: "Why can diversification be useful?",
          options: [
            "It can help spread investment risk",
            "It guarantees profit",
            "It removes all risk",
            "It guarantees no loss",
          ],
          answer: 0,
        },
        {
          question: "Which is a good investing habit?",
          options: [
            "Learning, planning and reviewing investments",
            "Investing without understanding",
            "Following rumours",
            "Putting all money into one investment",
          ],
          answer: 0,
        },
      ],
    },

    Kannada: {
      title: "ಹೂಡಿಕೆಯ ರಸಪ್ರಶ್ನೆ",
      question: "ಪ್ರಶ್ನೆ",
      next: "ಮುಂದಿನ ಪ್ರಶ್ನೆ",
      finish: "ರಸಪ್ರಶ್ನೆ ಮುಗಿಸಿ",

      questions: [
        {
          question: "ಹೂಡಿಕೆ ಎಂದರೇನು?",
          options: [
            "ಹಣದ ಮೌಲ್ಯವನ್ನು ಹೆಚ್ಚಿಸುವ ಉದ್ದೇಶದಿಂದ ಹಣವನ್ನು ಬಳಸುವುದು",
            "ಎಲ್ಲಾ ಹಣವನ್ನು ಖರ್ಚು ಮಾಡುವುದು",
            "ಹಣವನ್ನು ಯಾವುದೇ ಉದ್ದೇಶವಿಲ್ಲದೆ ಇಡುವುದು",
            "ಹಣವನ್ನು ಸಾಲ ಪಡೆಯುವುದು",
          ],
          answer: 0,
        },
        {
          question: "ಜನರು ಹಣವನ್ನು ಏಕೆ ಹೂಡಿಕೆ ಮಾಡುತ್ತಾರೆ?",
          options: [
            "ಕಾಲಕ್ರಮೇಣ ಹಣವನ್ನು ಬೆಳೆಸುವ ಸಾಧ್ಯತೆಗಾಗಿ",
            "ಎಲ್ಲಾ ಹಣವನ್ನು ಖರ್ಚು ಮಾಡಲು",
            "ಹಣಕಾಸಿನ ಯೋಜನೆಯನ್ನು ತಪ್ಪಿಸಲು",
            "ಅನಗತ್ಯ ಖರ್ಚುಗಳನ್ನು ಹೆಚ್ಚಿಸಲು",
          ],
          answer: 0,
        },
        {
          question: "ಹೂಡಿಕೆ ಮಾಡುವ ಮೊದಲು ಏನನ್ನು ತಿಳಿದುಕೊಳ್ಳಬೇಕು?",
          options: [
            "ಅಪಾಯಗಳು ಮತ್ತು ಹೂಡಿಕೆ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ ಎಂಬುದನ್ನು",
            "ಜಾಹೀರಾತನ್ನು ಮಾತ್ರ",
            "ಲಾಭವನ್ನು ಮಾತ್ರ",
            "ಹೂಡಿಕೆಯ ಬಗ್ಗೆ ಏನನ್ನೂ ತಿಳಿಯಬೇಕಿಲ್ಲ",
          ],
          answer: 0,
        },
        {
          question: "ಹೂಡಿಕೆಯ ಅಪಾಯ ಎಂದರೇನು?",
          options: [
            "ಹೂಡಿಕೆಯ ಮೌಲ್ಯ ಕಡಿಮೆಯಾಗುವ ಸಾಧ್ಯತೆ",
            "ಖಚಿತವಾದ ಲಾಭ",
            "ಉಚಿತ ಹಣ",
            "ಒಂದು ರೀತಿಯ ಉಳಿತಾಯ",
          ],
          answer: 0,
        },
        {
          question: "ವೈವಿಧ್ಯೀಕರಣ ಎಂದರೇನು?",
          options: [
            "ಹಣವನ್ನು ವಿವಿಧ ಹೂಡಿಕೆಗಳಲ್ಲಿ ಹಂಚುವುದು",
            "ಎಲ್ಲಾ ಹಣವನ್ನು ಒಂದೇ ಹೂಡಿಕೆಯಲ್ಲಿ ಇಡುವುದು",
            "ಎಲ್ಲಾ ಉಳಿತಾಯವನ್ನು ಖರ್ಚು ಮಾಡುವುದು",
            "ಹಣಕಾಸಿನ ಯೋಜನೆಯನ್ನು ತಪ್ಪಿಸುವುದು",
          ],
          answer: 0,
        },
        {
          question: "ಹೂಡಿಕೆಯ ಗುರಿ ಏಕೆ ಉಪಯುಕ್ತ?",
          options: [
            "ಏಕೆ ಮತ್ತು ಎಷ್ಟು ಕಾಲ ಹೂಡಿಕೆ ಮಾಡಬೇಕು ಎಂಬುದನ್ನು ಯೋಜಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ",
            "ಅನಗತ್ಯ ಖರ್ಚನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ",
            "ಎಲ್ಲಾ ಅಪಾಯಗಳನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ",
            "ಲಾಭವನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ",
          ],
          answer: 0,
        },
        {
          question: "ಹೂಡಿಕೆಯ ಆದಾಯದ ಬಗ್ಗೆ ಸರಿಯಾದ ಹೇಳಿಕೆ ಯಾವುದು?",
          options: [
            "ಆದಾಯ ಯಾವಾಗಲೂ ಖಚಿತವಾಗಿರುವುದಿಲ್ಲ",
            "ಪ್ರತಿ ಹೂಡಿಕೆಯೂ ಯಾವಾಗಲೂ ಲಾಭ ನೀಡುತ್ತದೆ",
            "ನಷ್ಟವಾಗುವುದು ಅಸಾಧ್ಯ",
            "ಎಲ್ಲಾ ಹೂಡಿಕೆಗಳ ಆದಾಯ ಒಂದೇ ಆಗಿರುತ್ತದೆ",
          ],
          answer: 0,
        },
        {
          question: "ಹೂಡಿಕೆ ಮಾಡುವ ಮೊದಲು ಆರಂಭಿಕರು ಏನು ಮಾಡಬೇಕು?",
          options: [
            "ಮೂಲಭೂತ ವಿಷಯಗಳನ್ನು ಕಲಿತು ಹೂಡಿಕೆಯ ಬಗ್ಗೆ ತಿಳಿದುಕೊಳ್ಳಬೇಕು",
            "ಏನನ್ನೂ ಕಲಿಯದೆ ಹೂಡಿಕೆ ಮಾಡಬೇಕು",
            "ಪ್ರತಿ ಜಾಹೀರಾತನ್ನು ನಂಬಬೇಕು",
            "ತಕ್ಷಣ ಹಣ ಸಾಲ ಪಡೆಯಬೇಕು",
          ],
          answer: 0,
        },
        {
          question: "ವೈವಿಧ್ಯೀಕರಣ ಏಕೆ ಉಪಯುಕ್ತವಾಗಬಹುದು?",
          options: [
            "ಹೂಡಿಕೆಯ ಅಪಾಯವನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡಬಹುದು",
            "ಲಾಭವನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ",
            "ಎಲ್ಲಾ ಅಪಾಯವನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ",
            "ನಷ್ಟವಾಗುವುದಿಲ್ಲ ಎಂದು ಖಚಿತಪಡಿಸುತ್ತದೆ",
          ],
          answer: 0,
        },
        {
          question: "ಒಳ್ಳೆಯ ಹೂಡಿಕೆ ಅಭ್ಯಾಸ ಯಾವುದು?",
          options: [
            "ಕಲಿಯುವುದು, ಯೋಜಿಸುವುದು ಮತ್ತು ಹೂಡಿಕೆಗಳನ್ನು ಪರಿಶೀಲಿಸುವುದು",
            "ತಿಳಿಯದೆ ಹೂಡಿಕೆ ಮಾಡುವುದು",
            "ವದಂತಿಗಳನ್ನು ಅನುಸರಿಸುವುದು",
            "ಎಲ್ಲಾ ಹಣವನ್ನು ಒಂದೇ ಹೂಡಿಕೆಯಲ್ಲಿ ಇಡುವುದು",
          ],
          answer: 0,
        },
      ],
    },
  };

  const quizData = content[language] || content.English;
  const questions = quizData.questions;
  const question = questions[currentQuestion];

  const handleNext = async () => {
  if (selected === null) {
    return;
  }

  const newScore =
    score + (selected === question.answer ? 1 : 0);

  if (currentQuestion === questions.length - 1) {
    try {
      await saveProgress("Investing");
      await saveQuizResult("Investing", newScore, questions.length);

      localStorage.setItem("investingCompleted", "true");

      navigate("/result", {
        state: {
          score: newScore,
          total: questions.length,
        },
      });
    } catch (error) {
      console.error(error);
      alert("Could not save your result. Please try again.");
    }
  } else {
    setScore(newScore);
    setCurrentQuestion(currentQuestion + 1);
    setSelected(null);
  }
};

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && selected !== null) {
      event.preventDefault();
      handleNext();
    }
  };

  return (
    <div className="quiz-page">

      <h1>{quizData.title}</h1>

      <p className="quiz-progress">
        {quizData.question} {currentQuestion + 1} /{" "}
        {questions.length}
      </p>

      <form
        onSubmit={(event) => {
          event.preventDefault();

          if (selected !== null) {
            handleNext();
          }
        }}
        onKeyDown={handleKeyDown}
      >

        <h2 className="quiz-question">
          {question.question}
        </h2>

        <div className="quiz-options">

          {question.options.map((option, index) => (
            <label
              key={index}
              className={`quiz-option ${
                selected === index ? "selected" : ""
              }`}
              tabIndex="0"
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  setSelected(index);
                }
              }}
            >
              <input
                type="radio"
                name="answer"
                value={index}
                checked={selected === index}
                onChange={() => setSelected(index)}
              />

              <span>{option}</span>
            </label>
          ))}

        </div>

        <button
          type="submit"
          className="next-button"
          disabled={selected === null}
        >
          {currentQuestion === questions.length - 1
            ? quizData.finish
            : quizData.next}
        </button>

      </form>

    </div>
  );
}

export default InvestingQuiz;
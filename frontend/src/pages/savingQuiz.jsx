import { useState } from "react";
import { useNavigate } from "react-router-dom";
import{saveProgress,saveQuizResult}from"../api";

function SavingQuiz() {
  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  const language =
    localStorage.getItem("language") || "English";

  const content = {
    English: {
      title: "Saving Quiz",
      question: "Question",
      next: "Next Question",
      finish: "Finish Quiz",

      questions: [
        {
          question: "What is saving?",
          options: [
            "Keeping some money for future needs",
            "Spending all your money",
            "Borrowing money",
            "Ignoring your expenses",
          ],
          answer: 0,
        },
        {
          question: "Why should we have a saving goal?",
          options: [
            "To know what we are saving for",
            "To spend more money",
            "To avoid planning",
            "To increase unnecessary expenses",
          ],
          answer: 0,
        },
        {
          question: "Which is a good saving habit?",
          options: [
            "Saving money regularly",
            "Spending everything immediately",
            "Ignoring your savings",
            "Buying unnecessary things",
          ],
          answer: 0,
        },
        {
          question: "What is emergency savings?",
          options: [
            "Money kept for unexpected expenses",
            "Money spent on entertainment",
            "Money used for games",
            "Money borrowed from friends",
          ],
          answer: 0,
        },
        {
          question: "Why should we track our savings?",
          options: [
            "To know our progress",
            "To spend more",
            "To avoid saving",
            "To increase unnecessary spending",
          ],
          answer: 0,
        },
        {
          question: "What should you do before an unnecessary purchase?",
          options: [
            "Think about whether you really need it",
            "Buy it immediately",
            "Spend all your savings",
            "Ignore your budget",
          ],
          answer: 0,
        },
        {
          question: "What can help you reach a saving goal?",
          options: [
            "Saving small amounts regularly",
            "Spending without planning",
            "Ignoring your goal",
            "Using all your savings",
          ],
          answer: 0,
        },
        {
          question: "Where can savings be kept safely?",
          options: [
            "A bank savings account",
            "Anywhere without tracking",
            "Only in games",
            "By spending it",
          ],
          answer: 0,
        },
        {
          question: "What happens when you save regularly?",
          options: [
            "Your savings can grow over time",
            "Your savings disappear",
            "Your expenses always increase",
            "You cannot reach financial goals",
          ],
          answer: 0,
        },
        {
          question: "Which is important for successful saving?",
          options: [
            "Regular saving and planning",
            "Spending without thinking",
            "Ignoring financial goals",
            "Never checking your savings",
          ],
          answer: 0,
        },
      ],
    },

    Kannada: {
      title: "ಉಳಿತಾಯದ ರಸಪ್ರಶ್ನೆ",
      question: "ಪ್ರಶ್ನೆ",
      next: "ಮುಂದಿನ ಪ್ರಶ್ನೆ",
      finish: "ರಸಪ್ರಶ್ನೆ ಮುಗಿಸಿ",

      questions: [
        {
          question: "ಉಳಿತಾಯ ಎಂದರೇನು?",
          options: [
            "ಭವಿಷ್ಯದ ಅಗತ್ಯಗಳಿಗಾಗಿ ಕೆಲವು ಹಣವನ್ನು ಉಳಿಸುವುದು",
            "ಎಲ್ಲಾ ಹಣವನ್ನು ಖರ್ಚು ಮಾಡುವುದು",
            "ಹಣವನ್ನು ಸಾಲ ಪಡೆಯುವುದು",
            "ಖರ್ಚುಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸುವುದು",
          ],
          answer: 0,
        },
        {
          question: "ನಾವು ಉಳಿತಾಯದ ಗುರಿಯನ್ನು ಏಕೆ ಹೊಂದಬೇಕು?",
          options: [
            "ನಾವು ಯಾವುದಕ್ಕಾಗಿ ಉಳಿತಾಯ ಮಾಡುತ್ತಿದ್ದೇವೆ ಎಂಬುದನ್ನು ತಿಳಿಯಲು",
            "ಹೆಚ್ಚು ಹಣ ಖರ್ಚು ಮಾಡಲು",
            "ಯೋಜನೆಯನ್ನು ತಪ್ಪಿಸಲು",
            "ಅನಗತ್ಯ ಖರ್ಚುಗಳನ್ನು ಹೆಚ್ಚಿಸಲು",
          ],
          answer: 0,
        },
        {
          question: "ಒಳ್ಳೆಯ ಉಳಿತಾಯದ ಅಭ್ಯಾಸ ಯಾವುದು?",
          options: [
            "ನಿಯಮಿತವಾಗಿ ಹಣವನ್ನು ಉಳಿಸುವುದು",
            "ಎಲ್ಲಾ ಹಣವನ್ನು ತಕ್ಷಣ ಖರ್ಚು ಮಾಡುವುದು",
            "ಉಳಿತಾಯವನ್ನು ನಿರ್ಲಕ್ಷಿಸುವುದು",
            "ಅನಗತ್ಯ ವಸ್ತುಗಳನ್ನು ಖರೀದಿಸುವುದು",
          ],
          answer: 0,
        },
        {
          question: "ತುರ್ತು ಉಳಿತಾಯ ಎಂದರೇನು?",
          options: [
            "ಅನಿರೀಕ್ಷಿತ ಖರ್ಚುಗಳಿಗಾಗಿ ಇಡುವ ಹಣ",
            "ಮನರಂಜನೆಗೆ ಖರ್ಚು ಮಾಡುವ ಹಣ",
            "ಆಟಗಳಿಗೆ ಬಳಸುವ ಹಣ",
            "ಸ್ನೇಹಿತರಿಂದ ಸಾಲ ಪಡೆದ ಹಣ",
          ],
          answer: 0,
        },
        {
          question: "ನಮ್ಮ ಉಳಿತಾಯವನ್ನು ಏಕೆ ಪರಿಶೀಲಿಸಬೇಕು?",
          options: [
            "ನಮ್ಮ ಪ್ರಗತಿಯನ್ನು ತಿಳಿಯಲು",
            "ಹೆಚ್ಚು ಖರ್ಚು ಮಾಡಲು",
            "ಉಳಿತಾಯವನ್ನು ತಪ್ಪಿಸಲು",
            "ಅನಗತ್ಯ ಖರ್ಚುಗಳನ್ನು ಹೆಚ್ಚಿಸಲು",
          ],
          answer: 0,
        },
        {
          question: "ಅನಗತ್ಯ ವಸ್ತುವನ್ನು ಖರೀದಿಸುವ ಮೊದಲು ಏನು ಮಾಡಬೇಕು?",
          options: [
            "ಅದು ನಿಜವಾಗಿಯೂ ಅಗತ್ಯವಿದೆಯೇ ಎಂದು ಯೋಚಿಸಬೇಕು",
            "ತಕ್ಷಣ ಖರೀದಿಸಬೇಕು",
            "ಎಲ್ಲಾ ಉಳಿತಾಯವನ್ನು ಖರ್ಚು ಮಾಡಬೇಕು",
            "ಬಜೆಟ್ ಅನ್ನು ನಿರ್ಲಕ್ಷಿಸಬೇಕು",
          ],
          answer: 0,
        },
        {
          question: "ಉಳಿತಾಯದ ಗುರಿಯನ್ನು ತಲುಪಲು ಯಾವುದು ಸಹಾಯ ಮಾಡುತ್ತದೆ?",
          options: [
            "ನಿಯಮಿತವಾಗಿ ಸಣ್ಣ ಮೊತ್ತಗಳನ್ನು ಉಳಿಸುವುದು",
            "ಯೋಜನೆ ಇಲ್ಲದೆ ಖರ್ಚು ಮಾಡುವುದು",
            "ಗುರಿಯನ್ನು ನಿರ್ಲಕ್ಷಿಸುವುದು",
            "ಎಲ್ಲಾ ಉಳಿತಾಯವನ್ನು ಬಳಸುವುದು",
          ],
          answer: 0,
        },
        {
          question: "ಉಳಿತಾಯವನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಎಲ್ಲಿ ಇಡಬಹುದು?",
          options: [
            "ಬ್ಯಾಂಕ್ ಉಳಿತಾಯ ಖಾತೆಯಲ್ಲಿ",
            "ಯಾವುದೇ ದಾಖಲೆಯಿಲ್ಲದೆ ಎಲ್ಲಿಯಾದರೂ",
            "ಆಟಗಳಲ್ಲಿ ಮಾತ್ರ",
            "ಅದನ್ನು ಖರ್ಚು ಮಾಡುವ ಮೂಲಕ",
          ],
          answer: 0,
        },
        {
          question: "ನೀವು ನಿಯಮಿತವಾಗಿ ಉಳಿತಾಯ ಮಾಡಿದಾಗ ಏನಾಗುತ್ತದೆ?",
          options: [
            "ಕಾಲಕ್ರಮೇಣ ನಿಮ್ಮ ಉಳಿತಾಯ ಹೆಚ್ಚಾಗಬಹುದು",
            "ನಿಮ್ಮ ಉಳಿತಾಯ ಕಣ್ಮರೆಯಾಗುತ್ತದೆ",
            "ನಿಮ್ಮ ಖರ್ಚು ಯಾವಾಗಲೂ ಹೆಚ್ಚಾಗುತ್ತದೆ",
            "ನೀವು ಹಣಕಾಸಿನ ಗುರಿಗಳನ್ನು ತಲುಪಲು ಸಾಧ್ಯವಿಲ್ಲ",
          ],
          answer: 0,
        },
        {
          question: "ಯಶಸ್ವಿ ಉಳಿತಾಯಕ್ಕೆ ಯಾವುದು ಮುಖ್ಯ?",
          options: [
            "ನಿಯಮಿತ ಉಳಿತಾಯ ಮತ್ತು ಯೋಜನೆ",
            "ಯೋಚಿಸದೆ ಖರ್ಚು ಮಾಡುವುದು",
            "ಹಣಕಾಸಿನ ಗುರಿಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸುವುದು",
            "ಉಳಿತಾಯವನ್ನು ಎಂದಿಗೂ ಪರಿಶೀಲಿಸದಿರುವುದು",
          ],
          answer: 0,
        },
      ],
    },
  };

  const quizData =
    content[language] || content.English;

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
  return (
    <div className="quiz-page">

      <h1>{quizData.title}</h1>

      <p className="quiz-progress">
        {quizData.question} {currentQuestion + 1} /{" "}
        {questions.length}
      </p>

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
          >
            <input
              type="radio"
              name="answer"
              checked={selected === index}
              onChange={() => setSelected(index)}
            />

            <span>{option}</span>
          </label>
        ))}

      </div>

      <button
        className="next-button"
        onClick={handleNext}
        disabled={selected === null}
      >
        {currentQuestion === questions.length - 1
          ? quizData.finish
          : quizData.next}
      </button>

    </div>
  );
}

export default SavingQuiz;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import{saveProgress,saveQuizResult}from"../api";

function Quiz() {
  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  const language =
    localStorage.getItem("language") || "English";

  const text = {
    English: {
      title: "Financial Literacy Quiz",
      question: "Question",
      next: "Next Question",
      finish: "Finish Quiz",
    },

    Kannada: {
      title: "ಹಣಕಾಸು ಸಾಕ್ಷರತಾ ರಸಪ್ರಶ್ನೆ",
      question: "ಪ್ರಶ್ನೆ",
      next: "ಮುಂದಿನ ಪ್ರಶ್ನೆ",
      finish: "ರಸಪ್ರಶ್ನೆ ಮುಗಿಸಿ",
    },

    Hindi: {
      title: "वित्तीय साक्षरता क्विज़",
      question: "प्रश्न",
      next: "अगला प्रश्न",
      finish: "क्विज़ समाप्त करें",
    },

    Telugu: {
      title: "ఆర్థిక అక్షరాస్యత క్విజ్",
      question: "ప్రశ్న",
      next: "తదుపరి ప్రశ్న",
      finish: "క్విజ్ ముగించండి",
    },
  };

  const questions = {
    English: [
      {
        question: "What is budgeting?",
        options: [
          "Planning how to use money",
          "Spending all your money",
          "Borrowing money",
          "Avoiding savings",
        ],
        answer: 0,
      },
      {
        question: "What is income?",
        options: [
          "Money that you receive",
          "Money that you lose",
          "Only money spent on food",
          "Only money saved",
        ],
        answer: 0,
      },
      {
        question: "Which is a need?",
        options: [
          "Food",
          "Video game",
          "Movie",
          "Toy",
        ],
        answer: 0,
      },
      {
        question: "Which is a want?",
        options: [
          "Entertainment",
          "Food",
          "Education",
          "Basic transport",
        ],
        answer: 0,
      },
      {
        question: "Why should we track expenses?",
        options: [
          "To understand where our money goes",
          "To spend more money",
          "To avoid saving",
          "To increase unnecessary spending",
        ],
        answer: 0,
      },
      {
        question: "What is saving?",
        options: [
          "Keeping some money for future needs",
          "Spending all your money",
          "Borrowing money",
          "Ignoring expenses",
        ],
        answer: 0,
      },
      {
        question: "What is an emergency fund?",
        options: [
          "Money kept for unexpected expenses",
          "Money spent on entertainment",
          "Money used for games",
          "Money borrowed from friends",
        ],
        answer: 0,
      },
      {
        question: "Why are financial goals useful?",
        options: [
          "They give us a target to save for",
          "They encourage unnecessary spending",
          "They stop us from planning",
          "They increase expenses",
        ],
        answer: 0,
      },
      {
        question: "Which is a good budgeting habit?",
        options: [
          "Reviewing your expenses regularly",
          "Spending without planning",
          "Ignoring your income",
          "Never saving money",
        ],
        answer: 0,
      },
      {
        question: "What should you do before spending money?",
        options: [
          "Think about your needs and budget",
          "Spend immediately",
          "Ignore your budget",
          "Spend all your savings",
        ],
        answer: 0,
      },
    ],

    Kannada: [
      {
        question: "ಬಜೆಟ್ ಎಂದರೇನು?",
        options: [
          "ಹಣವನ್ನು ಹೇಗೆ ಬಳಸಬೇಕು ಎಂಬ ಯೋಜನೆ",
          "ಎಲ್ಲಾ ಹಣವನ್ನು ಖರ್ಚು ಮಾಡುವುದು",
          "ಹಣವನ್ನು ಸಾಲ ಪಡೆಯುವುದು",
          "ಉಳಿತಾಯ ಮಾಡದಿರುವುದು",
        ],
        answer: 0,
      },
      {
        question: "ಆದಾಯ ಎಂದರೇನು?",
        options: [
          "ನೀವು ಪಡೆಯುವ ಹಣ",
          "ನೀವು ಕಳೆದುಕೊಳ್ಳುವ ಹಣ",
          "ಆಹಾರಕ್ಕೆ ಮಾತ್ರ ಖರ್ಚಾಗುವ ಹಣ",
          "ಉಳಿತಾಯ ಮಾಡಿದ ಹಣ ಮಾತ್ರ",
        ],
        answer: 0,
      },
      {
        question: "ಇವುಗಳಲ್ಲಿ ಅಗತ್ಯ ಯಾವುದು?",
        options: [
          "ಆಹಾರ",
          "ವೀಡಿಯೋ ಗೇಮ್",
          "ಸಿನಿಮಾ",
          "ಆಟಿಕೆ",
        ],
        answer: 0,
      },
      {
        question: "ಇವುಗಳಲ್ಲಿ ಆಸೆ ಯಾವುದು?",
        options: [
          "ಮನರಂಜನೆ",
          "ಆಹಾರ",
          "ಶಿಕ್ಷಣ",
          "ಅಗತ್ಯ ಸಾರಿಗೆ",
        ],
        answer: 0,
      },
      {
        question: "ಖರ್ಚುಗಳನ್ನು ಏಕೆ ದಾಖಲಿಸಬೇಕು?",
        options: [
          "ಹಣ ಎಲ್ಲಿ ಖರ್ಚಾಗುತ್ತಿದೆ ಎಂಬುದನ್ನು ತಿಳಿಯಲು",
          "ಹೆಚ್ಚು ಹಣ ಖರ್ಚು ಮಾಡಲು",
          "ಉಳಿತಾಯ ಮಾಡದಿರಲು",
          "ಅನಗತ್ಯ ಖರ್ಚು ಹೆಚ್ಚಿಸಲು",
        ],
        answer: 0,
      },
      {
        question: "ಉಳಿತಾಯ ಎಂದರೇನು?",
        options: [
          "ಭವಿಷ್ಯದ ಅಗತ್ಯಗಳಿಗಾಗಿ ಹಣವನ್ನು ಉಳಿಸುವುದು",
          "ಎಲ್ಲಾ ಹಣವನ್ನು ಖರ್ಚು ಮಾಡುವುದು",
          "ಹಣವನ್ನು ಸಾಲ ಪಡೆಯುವುದು",
          "ಖರ್ಚುಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸುವುದು",
        ],
        answer: 0,
      },
      {
        question: "ತುರ್ತು ನಿಧಿ ಎಂದರೇನು?",
        options: [
          "ಅನಿರೀಕ್ಷಿತ ಖರ್ಚುಗಳಿಗಾಗಿ ಇಡುವ ಹಣ",
          "ಮನರಂಜನೆಗೆ ಖರ್ಚು ಮಾಡುವ ಹಣ",
          "ಆಟಗಳಿಗೆ ಬಳಸುವ ಹಣ",
          "ಸ್ನೇಹಿತರಿಂದ ಸಾಲ ಪಡೆದ ಹಣ",
        ],
        answer: 0,
      },
      {
        question: "ಹಣಕಾಸಿನ ಗುರಿಗಳು ಏಕೆ ಉಪಯುಕ್ತ?",
        options: [
          "ಉಳಿತಾಯ ಮಾಡಲು ಗುರಿಯನ್ನು ನೀಡುತ್ತವೆ",
          "ಅನಗತ್ಯ ಖರ್ಚನ್ನು ಹೆಚ್ಚಿಸುತ್ತವೆ",
          "ಯೋಜನೆ ಮಾಡುವುದನ್ನು ತಡೆಯುತ್ತವೆ",
          "ಖರ್ಚುಗಳನ್ನು ಹೆಚ್ಚಿಸುತ್ತವೆ",
        ],
        answer: 0,
      },
      {
        question: "ಒಳ್ಳೆಯ ಬಜೆಟ್ ಅಭ್ಯಾಸ ಯಾವುದು?",
        options: [
          "ನಿಯಮಿತವಾಗಿ ಖರ್ಚುಗಳನ್ನು ಪರಿಶೀಲಿಸುವುದು",
          "ಯೋಜನೆ ಇಲ್ಲದೆ ಖರ್ಚು ಮಾಡುವುದು",
          "ಆದಾಯವನ್ನು ನಿರ್ಲಕ್ಷಿಸುವುದು",
          "ಎಂದಿಗೂ ಹಣ ಉಳಿಸದಿರುವುದು",
        ],
        answer: 0,
      },
      {
        question: "ಹಣ ಖರ್ಚು ಮಾಡುವ ಮೊದಲು ಏನು ಮಾಡಬೇಕು?",
        options: [
          "ಅಗತ್ಯ ಮತ್ತು ಬಜೆಟ್ ಬಗ್ಗೆ ಯೋಚಿಸಬೇಕು",
          "ತಕ್ಷಣ ಖರ್ಚು ಮಾಡಬೇಕು",
          "ಬಜೆಟ್ ಅನ್ನು ನಿರ್ಲಕ್ಷಿಸಬೇಕು",
          "ಎಲ್ಲಾ ಉಳಿತಾಯವನ್ನು ಖರ್ಚು ಮಾಡಬೇಕು",
        ],
        answer: 0,
      },
    ],

    Hindi: [
      {
        question: "बजट क्या है?",
        options: [
          "पैसे का उपयोग करने की योजना",
          "सारा पैसा खर्च करना",
          "पैसे उधार लेना",
          "बचत से बचना",
        ],
        answer: 0,
      },
      {
        question: "आय क्या है?",
        options: [
          "जो पैसा आपको मिलता है",
          "जो पैसा आप खोते हैं",
          "केवल भोजन पर खर्च किया गया पैसा",
          "केवल बचाया गया पैसा",
        ],
        answer: 0,
      },
      {
        question: "इनमें से जरूरत क्या है?",
        options: [
          "भोजन",
          "वीडियो गेम",
          "फिल्म",
          "खिलौना",
        ],
        answer: 0,
      },
      {
        question: "इनमें से इच्छा क्या है?",
        options: [
          "मनोरंजन",
          "भोजन",
          "शिक्षा",
          "जरूरी परिवहन",
        ],
        answer: 0,
      },
      {
        question: "खर्चों को रिकॉर्ड क्यों करना चाहिए?",
        options: [
          "यह जानने के लिए कि पैसा कहाँ जा रहा है",
          "अधिक पैसा खर्च करने के लिए",
          "बचत से बचने के लिए",
          "अनावश्यक खर्च बढ़ाने के लिए",
        ],
        answer: 0,
      },
      {
        question: "बचत क्या है?",
        options: [
          "भविष्य की जरूरतों के लिए पैसा रखना",
          "सारा पैसा खर्च करना",
          "पैसे उधार लेना",
          "खर्चों को नजरअंदाज करना",
        ],
        answer: 0,
      },
      {
        question: "आपातकालीन निधि क्या है?",
        options: [
          "अचानक आने वाले खर्चों के लिए रखा पैसा",
          "मनोरंजन पर खर्च किया गया पैसा",
          "गेम के लिए इस्तेमाल किया गया पैसा",
          "दोस्तों से उधार लिया गया पैसा",
        ],
        answer: 0,
      },
      {
        question: "वित्तीय लक्ष्य क्यों उपयोगी हैं?",
        options: [
          "वे बचत के लिए लक्ष्य देते हैं",
          "वे अनावश्यक खर्च बढ़ाते हैं",
          "वे योजना बनाने से रोकते हैं",
          "वे खर्च बढ़ाते हैं",
        ],
        answer: 0,
      },
      {
        question: "अच्छी बजट आदत कौन सी है?",
        options: [
          "नियमित रूप से खर्चों की समीक्षा करना",
          "बिना योजना खर्च करना",
          "आय को नजरअंदाज करना",
          "कभी पैसे न बचाना",
        ],
        answer: 0,
      },
      {
        question: "पैसा खर्च करने से पहले क्या करना चाहिए?",
        options: [
          "अपनी जरूरत और बजट के बारे में सोचना",
          "तुरंत खर्च करना",
          "बजट को नजरअंदाज करना",
          "सारी बचत खर्च करना",
        ],
        answer: 0,
      },
    ],

    Telugu: [
      {
        question: "బడ్జెట్ అంటే ఏమిటి?",
        options: [
          "డబ్బును ఎలా ఉపయోగించాలో ప్రణాళిక",
          "మొత్తం డబ్బును ఖర్చు చేయడం",
          "డబ్బును అప్పుగా తీసుకోవడం",
          "పొదుపు చేయకపోవడం",
        ],
        answer: 0,
      },
      {
        question: "ఆదాయం అంటే ఏమిటి?",
        options: [
          "మీకు లభించే డబ్బు",
          "మీరు కోల్పోయే డబ్బు",
          "ఆహారం కోసం మాత్రమే ఖర్చు చేసే డబ్బు",
          "పొదుపు చేసిన డబ్బు మాత్రమే",
        ],
        answer: 0,
      },
      {
        question: "వీటిలో అవసరం ఏది?",
        options: [
          "ఆహారం",
          "వీడియో గేమ్",
          "సినిమా",
          "బొమ్మ",
        ],
        answer: 0,
      },
      {
        question: "వీటిలో కోరిక ఏది?",
        options: [
          "వినోదం",
          "ఆహారం",
          "విద్య",
          "అవసరమైన రవాణా",
        ],
        answer: 0,
      },
      {
        question: "ఖర్చులను ఎందుకు నమోదు చేయాలి?",
        options: [
          "డబ్బు ఎక్కడ ఖర్చవుతుందో తెలుసుకోవడానికి",
          "ఎక్కువ డబ్బు ఖర్చు చేయడానికి",
          "పొదుపు చేయకుండా ఉండటానికి",
          "అనవసరమైన ఖర్చులను పెంచడానికి",
        ],
        answer: 0,
      },
      {
        question: "పొదుపు అంటే ఏమిటి?",
        options: [
          "భవిష్యత్ అవసరాల కోసం కొంత డబ్బు ఉంచడం",
          "మొత్తం డబ్బును ఖర్చు చేయడం",
          "డబ్బును అప్పుగా తీసుకోవడం",
          "ఖర్చులను పట్టించుకోకపోవడం",
        ],
        answer: 0,
      },
      {
        question: "అత్యవసర నిధి అంటే ఏమిటి?",
        options: [
          "అనుకోని ఖర్చుల కోసం ఉంచిన డబ్బు",
          "వినోదం కోసం ఖర్చు చేసే డబ్బు",
          "గేమ్స్ కోసం ఉపయోగించే డబ్బు",
          "స్నేహితుల నుండి అప్పుగా తీసుకున్న డబ్బు",
        ],
        answer: 0,
      },
      {
        question: "ఆర్థిక లక్ష్యాలు ఎందుకు ఉపయోగకరంగా ఉంటాయి?",
        options: [
          "పొదుపు చేయడానికి ఒక లక్ష్యాన్ని ఇస్తాయి",
          "అనవసరమైన ఖర్చులను పెంచుతాయి",
          "ప్రణాళిక చేయకుండా చేస్తాయి",
          "ఖర్చులను పెంచుతాయి",
        ],
        answer: 0,
      },
      {
        question: "మంచి బడ్జెట్ అలవాటు ఏది?",
        options: [
          "ఖర్చులను క్రమం తప్పకుండా పరిశీలించడం",
          "ప్రణాళిక లేకుండా ఖర్చు చేయడం",
          "ఆదాయాన్ని పట్టించుకోకపోవడం",
          "ఎప్పుడూ డబ్బు పొదుపు చేయకపోవడం",
        ],
        answer: 0,
      },
      {
        question: "డబ్బు ఖర్చు చేసే ముందు ఏమి చేయాలి?",
        options: [
          "మీ అవసరాలు మరియు బడ్జెట్ గురించి ఆలోచించాలి",
          "వెంటనే ఖర్చు చేయాలి",
          "బడ్జెట్‌ను పట్టించుకోకూడదు",
          "మొత్తం పొదుపును ఖర్చు చేయాలి",
        ],
        answer: 0,
      },
    ],
  };

  const quiz = questions[language] || questions.English;
  const question = quiz[currentQuestion];

  const handleNext = async () => {
  if (selected === null) {
    return;
  }

  const newScore =
    score + (selected === question.answer ? 1 : 0);

  if (currentQuestion === quiz.length - 1) {
    try {
      await saveProgress("Budgeting");
      await saveQuizResult("Budgeting", newScore, quiz.length);

      localStorage.setItem("budgetingCompleted", "true");

      navigate("/result", {
        state: {
          score: newScore,
          total: quiz.length,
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
    <div
  className="quiz-page"
  tabIndex="0"
  onKeyDown={(event) => {
    if (event.key === "Enter" && selected !== null) {
      event.preventDefault();
      handleNext();
    }
  }}
>

      <h1>
        {text[language].title}
      </h1>

      <p className="quiz-progress">
        {text[language].question}{" "}
        {currentQuestion + 1} / {quiz.length}
      </p>

      <h2 className="quiz-question">
        {question.question}
      </h2>

      <div
        className="quiz-options"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          width: "100%",
          maxWidth: "700px",
          margin: "25px auto",
        }}
      >
        {question.options.map((option, index) => (
          <label
            key={index}
            className={`quiz-option ${
              selected === index ? "selected" : ""
            }`}
            style={{
              display: "flex",
              alignItems: "center",
              width: "100%",
              boxSizing: "border-box",
              padding: "16px 20px",
              border: "2px solid #ddd",
              borderRadius: "12px",
              cursor: "pointer",
              background:
                selected === index
                  ? "#eff6ff"
                  : "white",
            }}
          >
            <input
              type="radio"
              name="answer"
              checked={selected === index}
              onChange={() => setSelected(index)}
              style={{
                marginRight: "12px",
                width: "18px",
                height: "18px",
              }}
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
        {currentQuestion === quiz.length - 1
          ? text[language].finish
          : text[language].next}
      </button>

    </div>
  );
}

export default Quiz;
import { useNavigate } from "react-router-dom";

function Lesson() {
  const navigate = useNavigate();

  const language = localStorage.getItem("language") || "English";
  const labels = {
  English: {
    explanation: "Explanation",
    points: "Important Points",
    example: "Real-World Example",
    steps: "Steps to Follow",
    mistakes: "Mistakes to Avoid",
  },

  Kannada: {
    explanation: "ವಿವರಣೆ",
    points: "ಪ್ರಮುಖ ಅಂಶಗಳು",
    example: "ನೈಜ ಜೀವನದ ಉದಾಹರಣೆ",
    steps: "ಅನುಸರಿಸಬೇಕಾದ ಹಂತಗಳು",
    mistakes: "ತಪ್ಪಿಸಬೇಕಾದ ತಪ್ಪುಗಳು",
  },

  Hindi: {
    explanation: "व्याख्या",
    points: "महत्वपूर्ण बिंदु",
    example: "वास्तविक जीवन का उदाहरण",
    steps: "पालन करने के चरण",
    mistakes: "बचने वाली गलतियां",
  },

  Telugu: {
    explanation: "వివరణ",
    points: "ముఖ్యమైన అంశాలు",
    example: "నిజ జీవిత ఉదాహరణ",
    steps: "అనుసరించాల్సిన దశలు",
    mistakes: "తప్పించుకోవాల్సిన తప్పులు",
  },
};

const currentLabels = labels[language] || labels.English;

  const lessons = {
    // =====================================================
    // ENGLISH
    // =====================================================

    English: {
      title: "Complete Guide to Budgeting",

      intro:
        "Budgeting is the process of planning how you will use your money. It helps you understand your income, control your expenses, save for future needs and work towards your financial goals.",

      sections: [
        {
          icon: "💰",
          title: "1. What is Budgeting?",

          paragraph:
            "Budgeting means making a plan for your money before you spend it. A budget shows how much money you receive, how much you need to spend and how much you can save. It helps you make thoughtful spending decisions instead of spending money without a plan.",

          points: [
            "A budget is a plan for your money.",
            "It includes income, expenses and savings.",
            "It helps control unnecessary spending.",
            "It helps you prepare for future needs.",
            "It helps you work towards financial goals."
          ],

          example:
            "A student receives ₹5,000 every month. Instead of spending the money randomly, the student can plan ₹1,500 for food, ₹800 for transport, ₹700 for education, ₹500 for entertainment and keep the remaining money for savings and other needs.",

          visual: "💰  INCOME  →  PLAN  →  SPENDING  →  SAVING"
        },

        {
          icon: "💵",
          title: "2. Understanding Income",

          paragraph:
            "Income is the money that you receive from different sources. For a student, income may come from parents or family members as pocket money or an allowance. For working people, income may come from salary, wages or business. Understanding your total income is the first step in creating a realistic budget.",

          points: [
            "Income is money that you receive.",
            "Salary is a common source of income.",
            "Students may receive pocket money or allowances.",
            "Businesses generate income through sales.",
            "Knowing your income helps you plan your spending."
          ],

          example:
            "If a student receives ₹5,000 every month from their family, ₹5,000 is the student's monthly income.",

          visual: "💵 Monthly Income = ₹5,000"
        },

        {
          icon: "🏠",
          title: "3. Needs and Wants",

          paragraph:
            "One of the most important parts of budgeting is understanding the difference between needs and wants. Needs are things that are necessary for daily life, while wants are things that we would like to have but can live without. Understanding this difference helps us make better spending decisions.",

          points: [
            "Needs are necessary for daily life.",
            "Wants are things we would like to have.",
            "Food and education are examples of needs.",
            "Games and entertainment are examples of wants.",
            "Needs should normally be considered before wants."
          ],

          example:
            "If you have ₹500 left and need to buy a textbook costing ₹400, buying the textbook is more important than spending ₹400 on entertainment.",

          visual: "🏠 NEEDS        🎮 WANTS"
        },

        {
          icon: "🧾",
          title: "4. Understanding Expenses",

          paragraph:
            "Expenses are the amounts of money you spend on goods and services. Some expenses may stay almost the same every month, while others can change depending on your activities. Tracking expenses helps you understand where your money is going.",

          points: [
            "Food is an expense.",
            "Transport is an expense.",
            "Education can be an expense.",
            "Entertainment can be an expense.",
            "Small expenses can add up over time."
          ],

          example:
            "If you spend ₹50 on snacks every day, the amount may look small. But repeated small expenses can become a significant part of your monthly spending.",

          visual: "🧾 FOOD + 🚌 TRANSPORT + 📚 EDUCATION + 🎮 FUN"
        },

        {
          icon: "📋",
          title: "5. How to Create a Budget",

          paragraph:
            "Creating a budget does not have to be difficult. Start by finding your total income and then list the expenses you expect during the month. After that, decide how much you want to save and set reasonable limits for different types of spending.",

          points: [
            "Calculate your total income.",
            "List all your regular expenses.",
            "Separate needs from wants.",
            "Decide how much you want to save.",
            "Set spending limits.",
            "Track your actual spending.",
            "Review your budget at the end of the month."
          ],

          example:
            "A student with ₹5,000 can first plan essential expenses such as food, transport and education. After that, the student can decide how much money can be used for entertainment and savings.",

          visual: "1️⃣ INCOME → 2️⃣ EXPENSES → 3️⃣ SAVINGS → 4️⃣ REVIEW"
        },

        {
          icon: "🏦",
          title: "6. Saving and Emergency Funds",

          paragraph:
            "Saving means keeping some money aside instead of spending everything immediately. An emergency fund is money kept for unexpected situations or expenses. Even when the amount saved is small, developing the habit of saving can help with future needs.",

          points: [
            "Try to save part of your income.",
            "Keep savings separate from regular spending.",
            "Savings can help with future goals.",
            "An emergency fund can help with unexpected expenses.",
            "Regular saving develops a good financial habit."
          ],

          example:
            "If a student receives ₹5,000, they may decide to keep ₹1,000 aside for future needs instead of spending all ₹5,000.",

          visual: "💵 ₹5,000 → 💰 ₹1,000 SAVED + 💳 ₹4,000 SPENDING"
        },

        {
          icon: "📊",
          title: "7. Track Your Expenses",

          paragraph:
            "Expense tracking means recording the money you spend. You can write your expenses in a notebook or use a simple digital record. Tracking helps you identify unnecessary spending and understand your spending habits.",

          points: [
            "Record your daily expenses.",
            "Keep receipts when necessary.",
            "Review your spending regularly.",
            "Look for unnecessary expenses.",
            "Compare actual spending with your budget."
          ],

          example:
            "Monday: Food ₹100. Tuesday: Bus ₹40. Wednesday: Entertainment ₹200. By recording these expenses, the student can understand where the money is going.",

          visual: "📅 MON ₹100 → TUE ₹40 → WED ₹200"
        },

        {
          icon: "🎯",
          title: "8. Set Financial Goals",

          paragraph:
            "A financial goal is a target that involves money. Goals give you a reason to save and help you decide how to use your money. Goals can be short-term, such as saving for a course, or long-term, such as saving for higher education.",

          points: [
            "Set a clear financial goal.",
            "Decide how much money you need.",
            "Set a target date when possible.",
            "Save regularly towards the goal.",
            "Track your progress."
          ],

          example:
            "If a student wants to save ₹2,000 for a course, they can divide the target into smaller amounts and save regularly until they reach ₹2,000.",

          visual: "🎯 GOAL ₹2,000 → 💰 SAVE → 📈 PROGRESS"
        },

        {
          icon: "⚠️",
          title: "9. Common Budgeting Mistakes",

          paragraph:
            "A budget is useful only when we follow it and review it. People sometimes make budgeting mistakes such as spending more than they receive, ignoring small expenses or failing to save. Recognizing these mistakes can help us improve our money management.",

          points: [
            "Spending more than your income.",
            "Ignoring small expenses.",
            "Not keeping any savings.",
            "Buying things without planning.",
            "Not tracking expenses.",
            "Never reviewing your budget."
          ],

          example:
            "If a student receives ₹5,000 but spends ₹5,500, they are spending more than their available income. Reviewing the budget can help identify where the extra ₹500 was spent.",

          visual: "⚠️ INCOME ₹5,000 < SPENDING ₹5,500"
        },

        {
          icon: "🧮",
          title: "10. Real-World Student Budget",

          paragraph:
            "Let's look at a simple example of how a student could organize ₹5,000 of monthly money. The exact amounts can be different for every person. The important idea is to plan before spending and keep some money aside for savings or future needs.",

          points: [
            "Start with your total available money.",
            "Plan essential expenses first.",
            "Keep some amount for savings.",
            "Set a reasonable amount for entertainment.",
            "Review the plan if your expenses change."
          ],

          example:
            "Suppose a student has ₹5,000 for one month. The student can divide the money into different categories according to their needs.",

          budget: [
            ["Food", "₹1,500"],
            ["Transport", "₹800"],
            ["Education", "₹700"],
            ["Entertainment", "₹500"],
            ["Savings", "₹1,000"],
            ["Emergency Fund", "₹500"]
          ]
        }
      ],

      quizTitle: "🎓 Ready to Test Your Knowledge?",
      quizText:
        "You have completed the budgeting lesson. Now test what you have learned.",
      quiz: "Take the 10-Question Quiz"
    },

    // =====================================================
    // KANNADA
    // =====================================================

    Kannada: {
      title: "ಬಜೆಟ್ ಕುರಿತು ಸಂಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ",

      intro:
        "ಬಜೆಟ್ ಎಂದರೆ ನಿಮ್ಮ ಹಣವನ್ನು ಹೇಗೆ ಬಳಸಬೇಕು ಎಂಬುದನ್ನು ಮುಂಚಿತವಾಗಿ ಯೋಜಿಸುವುದು. ಇದು ಆದಾಯವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು, ಖರ್ಚುಗಳನ್ನು ನಿಯಂತ್ರಿಸಲು, ಹಣವನ್ನು ಉಳಿಸಲು ಮತ್ತು ಭವಿಷ್ಯದ ಗುರಿಗಳನ್ನು ಸಾಧಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",

      sections: [
        {
          icon: "💰",
          title: "1. ಬಜೆಟ್ ಎಂದರೇನು?",

          paragraph:
            "ಬಜೆಟ್ ಎಂದರೆ ನಿಮ್ಮ ಹಣವನ್ನು ಖರ್ಚು ಮಾಡುವ ಮೊದಲು ಅದನ್ನು ಹೇಗೆ ಬಳಸಬೇಕು ಎಂಬುದರ ಯೋಜನೆ. ಇದರಲ್ಲಿ ನಿಮ್ಮ ಆದಾಯ, ಖರ್ಚು ಮತ್ತು ಉಳಿತಾಯವನ್ನು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ. ಬಜೆಟ್ ಮಾಡುವುದರಿಂದ ಯೋಜನೆ ಇಲ್ಲದೆ ಹಣವನ್ನು ಖರ್ಚು ಮಾಡುವುದನ್ನು ತಪ್ಪಿಸಬಹುದು.",

          points: [
            "ಬಜೆಟ್ ನಿಮ್ಮ ಹಣದ ಯೋಜನೆಯಾಗಿದೆ.",
            "ಇದರಲ್ಲಿ ಆದಾಯ, ಖರ್ಚು ಮತ್ತು ಉಳಿತಾಯ ಸೇರಿವೆ.",
            "ಅನಗತ್ಯ ಖರ್ಚುಗಳನ್ನು ನಿಯಂತ್ರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
            "ಭವಿಷ್ಯದ ಅಗತ್ಯಗಳಿಗಾಗಿ ಹಣ ಉಳಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
            "ಹಣಕಾಸಿನ ಗುರಿಗಳನ್ನು ಸಾಧಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."
          ],

          example:
            "ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿಗೆ ತಿಂಗಳಿಗೆ ₹5,000 ಬರುತ್ತದೆ ಎಂದು ಊಹಿಸೋಣ. ಅವನು ಆಹಾರಕ್ಕೆ ₹1,500, ಸಾರಿಗೆಗೆ ₹800, ಶಿಕ್ಷಣಕ್ಕೆ ₹700 ಮತ್ತು ಮನರಂಜನೆಗೆ ₹500 ಎಂದು ಯೋಜಿಸಿ ಉಳಿದ ಹಣವನ್ನು ಉಳಿತಾಯಕ್ಕೆ ಇಡಬಹುದು.",

          visual: "💰 ಆದಾಯ → 📋 ಯೋಜನೆ → 💳 ಖರ್ಚು → 🏦 ಉಳಿತಾಯ"
        },

        {
          icon: "💵",
          title: "2. ಆದಾಯವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು",

          paragraph:
            "ಆದಾಯ ಎಂದರೆ ನೀವು ಪಡೆಯುವ ಹಣ. ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಆದಾಯವು ಪಾಕೆಟ್ ಮನಿ ಅಥವಾ ಕುಟುಂಬದಿಂದ ದೊರೆಯುವ ಹಣವಾಗಿರಬಹುದು. ಕೆಲಸ ಮಾಡುವವರಿಗೆ ಸಂಬಳ ಅಥವಾ ವ್ಯವಹಾರದಿಂದ ಹಣ ಬರಬಹುದು. ನಿಮ್ಮ ಒಟ್ಟು ಆದಾಯವನ್ನು ತಿಳಿದುಕೊಳ್ಳುವುದು ಬಜೆಟ್ ತಯಾರಿಸುವ ಮೊದಲ ಹಂತವಾಗಿದೆ.",

          points: [
            "ಆದಾಯ ಎಂದರೆ ನೀವು ಪಡೆಯುವ ಹಣ.",
            "ಸಂಬಳವು ಆದಾಯದ ಒಂದು ಮೂಲವಾಗಿದೆ.",
            "ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಪಾಕೆಟ್ ಮನಿ ಆದಾಯವಾಗಬಹುದು.",
            "ವ್ಯವಹಾರದಿಂದಲೂ ಆದಾಯ ಬರುತ್ತದೆ.",
            "ಆದಾಯ ತಿಳಿದಿದ್ದರೆ ಖರ್ಚನ್ನು ಯೋಜಿಸಬಹುದು."
          ],

          example:
            "ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿಗೆ ಕುಟುಂಬದಿಂದ ಪ್ರತಿ ತಿಂಗಳು ₹5,000 ಸಿಗುತ್ತದೆ. ಈ ₹5,000 ಅವನ ಮಾಸಿಕ ಆದಾಯವಾಗಿದೆ.",

          visual: "💵 ಮಾಸಿಕ ಆದಾಯ = ₹5,000"
        },

        {
          icon: "🏠",
          title: "3. ಅಗತ್ಯಗಳು ಮತ್ತು ಆಸೆಗಳು",

          paragraph:
            "ಬಜೆಟ್ ಮಾಡುವಾಗ ಅಗತ್ಯಗಳು ಮತ್ತು ಆಸೆಗಳ ನಡುವಿನ ವ್ಯತ್ಯಾಸವನ್ನು ತಿಳಿದುಕೊಳ್ಳುವುದು ಬಹಳ ಮುಖ್ಯ. ಅಗತ್ಯಗಳು ಜೀವನಕ್ಕೆ ಮುಖ್ಯವಾದ ವಸ್ತುಗಳು. ಆಸೆಗಳು ಅಗತ್ಯವಿಲ್ಲದಿದ್ದರೂ ನಮಗೆ ಇಷ್ಟವಾಗುವ ವಸ್ತುಗಳು.",

          points: [
            "ಅಗತ್ಯಗಳು ದೈನಂದಿನ ಜೀವನಕ್ಕೆ ಮುಖ್ಯ.",
            "ಆಸೆಗಳು ನಮಗೆ ಬೇಕೆನಿಸುವ ಆದರೆ ಕಡ್ಡಾಯವಲ್ಲದ ವಸ್ತುಗಳು.",
            "ಆಹಾರ ಮತ್ತು ಶಿಕ್ಷಣ ಅಗತ್ಯಗಳ ಉದಾಹರಣೆಗಳು.",
            "ಆಟಗಳು ಮತ್ತು ಮನರಂಜನೆ ಆಸೆಗಳ ಉದಾಹರಣೆಗಳು.",
            "ಮೊದಲು ಅಗತ್ಯಗಳಿಗೆ ಆದ್ಯತೆ ನೀಡಬೇಕು."
          ],

          example:
            "ನಿಮ್ಮ ಬಳಿ ₹500 ಮಾತ್ರ ಇದ್ದು ₹400 ಬೆಲೆಯ ಪಠ್ಯಪುಸ್ತಕ ಬೇಕಾದರೆ, ಮನರಂಜನೆಗಾಗಿ ₹400 ಖರ್ಚು ಮಾಡುವುದಕ್ಕಿಂತ ಪಠ್ಯಪುಸ್ತಕ ಖರೀದಿಸುವುದು ಅಗತ್ಯ.",

          visual: "🏠 ಅಗತ್ಯಗಳು        🎮 ಆಸೆಗಳು"
        },

        {
          icon: "🧾",
          title: "4. ಖರ್ಚುಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು",

          paragraph:
            "ನೀವು ಹಣವನ್ನು ಖರ್ಚು ಮಾಡುವ ಪ್ರತಿಯೊಂದು ವಿಷಯವೂ ಖರ್ಚಾಗಿದೆ. ಕೆಲವು ಖರ್ಚುಗಳು ಪ್ರತಿ ತಿಂಗಳು ಬಹುತೇಕ ಒಂದೇ ಆಗಿರುತ್ತವೆ ಮತ್ತು ಕೆಲವು ಖರ್ಚುಗಳು ಬದಲಾಗುತ್ತವೆ. ಖರ್ಚುಗಳನ್ನು ದಾಖಲಿಸುವುದರಿಂದ ಹಣ ಎಲ್ಲಿ ಹೋಗುತ್ತಿದೆ ಎಂಬುದನ್ನು ತಿಳಿದುಕೊಳ್ಳಬಹುದು.",

          points: [
            "ಆಹಾರ ಒಂದು ಖರ್ಚಾಗಿದೆ.",
            "ಸಾರಿಗೆ ಒಂದು ಖರ್ಚಾಗಿದೆ.",
            "ಶಿಕ್ಷಣಕ್ಕೆ ಹಣ ಖರ್ಚಾಗಬಹುದು.",
            "ಮನರಂಜನೆಗೂ ಹಣ ಖರ್ಚಾಗಬಹುದು.",
            "ಸಣ್ಣ ಖರ್ಚುಗಳು ಸೇರಿ ದೊಡ್ಡ ಮೊತ್ತವಾಗಬಹುದು."
          ],

          example:
            "ಪ್ರತಿದಿನ ₹50 ತಿಂಡಿಗೆ ಖರ್ಚು ಮಾಡಿದರೆ ಅದು ಸಣ್ಣ ಮೊತ್ತದಂತೆ ಕಾಣಬಹುದು. ಆದರೆ ಪ್ರತಿದಿನ ಮಾಡುವ ಇಂತಹ ಖರ್ಚುಗಳು ತಿಂಗಳ ಕೊನೆಯಲ್ಲಿ ದೊಡ್ಡ ಮೊತ್ತವಾಗಬಹುದು.",

          visual: "🧾 ಆಹಾರ + 🚌 ಸಾರಿಗೆ + 📚 ಶಿಕ್ಷಣ + 🎮 ಮನರಂಜನೆ"
        },

        {
          icon: "📋",
          title: "5. ಬಜೆಟ್ ಹೇಗೆ ತಯಾರಿಸುವುದು?",

          paragraph:
            "ಬಜೆಟ್ ತಯಾರಿಸುವುದು ಕಷ್ಟವಲ್ಲ. ಮೊದಲು ನಿಮ್ಮ ಒಟ್ಟು ಆದಾಯವನ್ನು ತಿಳಿದುಕೊಳ್ಳಿ. ನಂತರ ಅಗತ್ಯವಾದ ಖರ್ಚುಗಳನ್ನು ಬರೆಯಿರಿ. ಅದರ ನಂತರ ಉಳಿತಾಯಕ್ಕೆ ಎಷ್ಟು ಹಣ ಇಡಬೇಕು ಎಂದು ನಿರ್ಧರಿಸಿ ಮತ್ತು ವಿವಿಧ ಖರ್ಚುಗಳಿಗೆ ಮಿತಿಯನ್ನು ನಿಗದಿಪಡಿಸಿ.",

          points: [
            "ನಿಮ್ಮ ಒಟ್ಟು ಆದಾಯವನ್ನು ಲೆಕ್ಕ ಹಾಕಿ.",
            "ಎಲ್ಲಾ ಖರ್ಚುಗಳನ್ನು ಬರೆಯಿರಿ.",
            "ಅಗತ್ಯಗಳು ಮತ್ತು ಆಸೆಗಳನ್ನು ಪ್ರತ್ಯೇಕಿಸಿ.",
            "ಉಳಿತಾಯದ ಮೊತ್ತವನ್ನು ನಿರ್ಧರಿಸಿ.",
            "ಖರ್ಚಿನ ಮಿತಿಗಳನ್ನು ನಿಗದಿಪಡಿಸಿ.",
            "ನಿಜವಾದ ಖರ್ಚುಗಳನ್ನು ದಾಖಲಿಸಿ.",
            "ತಿಂಗಳ ಕೊನೆಯಲ್ಲಿ ಬಜೆಟ್ ಪರಿಶೀಲಿಸಿ."
          ],

          example:
            "₹5,000 ಇರುವ ವಿದ್ಯಾರ್ಥಿಯು ಮೊದಲು ಆಹಾರ, ಸಾರಿಗೆ ಮತ್ತು ಶಿಕ್ಷಣದಂತಹ ಅಗತ್ಯ ಖರ್ಚುಗಳನ್ನು ಯೋಜಿಸಬಹುದು. ನಂತರ ಮನರಂಜನೆ ಮತ್ತು ಉಳಿತಾಯಕ್ಕೆ ಹಣವನ್ನು ಹಂಚಬಹುದು.",

          visual: "1️⃣ ಆದಾಯ → 2️⃣ ಖರ್ಚು → 3️⃣ ಉಳಿತಾಯ → 4️⃣ ಪರಿಶೀಲನೆ"
        },

        {
          icon: "🏦",
          title: "6. ಉಳಿತಾಯ ಮತ್ತು ತುರ್ತು ನಿಧಿ",

          paragraph:
            "ಉಳಿತಾಯ ಎಂದರೆ ಎಲ್ಲಾ ಹಣವನ್ನು ತಕ್ಷಣ ಖರ್ಚು ಮಾಡದೆ ಕೆಲವು ಹಣವನ್ನು ಭವಿಷ್ಯಕ್ಕಾಗಿ ಉಳಿಸುವುದು. ತುರ್ತು ನಿಧಿ ಎಂದರೆ ಅನಿರೀಕ್ಷಿತ ಖರ್ಚುಗಳಿಗಾಗಿ ಮೀಸಲಿಡುವ ಹಣ. ಚಿಕ್ಕ ಮೊತ್ತವಾದರೂ ನಿಯಮಿತವಾಗಿ ಉಳಿಸುವ ಅಭ್ಯಾಸ ಒಳ್ಳೆಯ ಹಣಕಾಸಿನ ಅಭ್ಯಾಸವಾಗಿದೆ.",

          points: [
            "ನಿಮ್ಮ ಆದಾಯದ ಒಂದು ಭಾಗವನ್ನು ಉಳಿಸಿ.",
            "ಉಳಿತಾಯದ ಹಣವನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಇಡಿ.",
            "ಭವಿಷ್ಯದ ಗುರಿಗಳಿಗೆ ಉಳಿತಾಯ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
            "ಅನಿರೀಕ್ಷಿತ ಖರ್ಚುಗಳಿಗೆ ತುರ್ತು ನಿಧಿ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
            "ನಿಯಮಿತ ಉಳಿತಾಯ ಒಳ್ಳೆಯ ಅಭ್ಯಾಸವಾಗಿದೆ."
          ],

          example:
            "ವಿದ್ಯಾರ್ಥಿಗೆ ₹5,000 ಬಂದರೆ, ಸಂಪೂರ್ಣ ಹಣವನ್ನು ಖರ್ಚು ಮಾಡುವ ಬದಲು ₹1,000 ಅನ್ನು ಭವಿಷ್ಯದ ಅಗತ್ಯಕ್ಕಾಗಿ ಉಳಿಸಬಹುದು.",

          visual: "💵 ₹5,000 → 🏦 ₹1,000 ಉಳಿತಾಯ + 💳 ₹4,000 ಖರ್ಚು"
        },

        {
          icon: "📊",
          title: "7. ನಿಮ್ಮ ಖರ್ಚುಗಳನ್ನು ದಾಖಲಿಸಿ",

          paragraph:
            "ಖರ್ಚುಗಳನ್ನು ದಾಖಲಿಸುವುದು ಎಂದರೆ ನೀವು ಖರ್ಚು ಮಾಡುವ ಹಣವನ್ನು ಬರೆಯುವುದು. ಇದನ್ನು ಪುಸ್ತಕದಲ್ಲಿ ಅಥವಾ ಡಿಜಿಟಲ್ ರೀತಿಯಲ್ಲಿ ಮಾಡಬಹುದು. ಖರ್ಚುಗಳನ್ನು ದಾಖಲಿಸುವುದರಿಂದ ಅನಗತ್ಯ ಖರ್ಚುಗಳನ್ನು ಗುರುತಿಸಬಹುದು.",

          points: [
            "ಪ್ರತಿದಿನದ ಖರ್ಚುಗಳನ್ನು ದಾಖಲಿಸಿ.",
            "ಅಗತ್ಯವಿದ್ದರೆ ಬಿಲ್‌ಗಳನ್ನು ಉಳಿಸಿ.",
            "ನಿಯಮಿತವಾಗಿ ನಿಮ್ಮ ಖರ್ಚು ಪರಿಶೀಲಿಸಿ.",
            "ಅನಗತ್ಯ ಖರ್ಚುಗಳನ್ನು ಗುರುತಿಸಿ.",
            "ನಿಜವಾದ ಖರ್ಚನ್ನು ಬಜೆಟ್‌ನೊಂದಿಗೆ ಹೋಲಿಸಿ."
          ],

          example:
            "ಸೋಮವಾರ ಆಹಾರ ₹100, ಮಂಗಳವಾರ ಬಸ್ ₹40 ಮತ್ತು ಬುಧವಾರ ಮನರಂಜನೆ ₹200 ಖರ್ಚಾದರೆ, ಈ ಖರ್ಚುಗಳನ್ನು ದಾಖಲಿಸುವುದರಿಂದ ಹಣ ಎಲ್ಲಿ ಹೋಗುತ್ತಿದೆ ಎಂಬುದು ತಿಳಿಯುತ್ತದೆ.",

          visual: "📅 ಸೋಮ ₹100 → ಮಂಗಳ ₹40 → ಬುಧ ₹200"
        },

        {
          icon: "🎯",
          title: "8. ಹಣಕಾಸಿನ ಗುರಿಗಳನ್ನು ಹೊಂದಿಸಿ",

          paragraph:
            "ಹಣಕಾಸಿನ ಗುರಿ ಎಂದರೆ ಹಣಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಒಂದು ನಿರ್ದಿಷ್ಟ ಗುರಿ. ಗುರಿಗಳನ್ನು ಹೊಂದುವುದರಿಂದ ಹಣವನ್ನು ಏಕೆ ಉಳಿಸಬೇಕು ಎಂಬುದು ಸ್ಪಷ್ಟವಾಗುತ್ತದೆ. ಗುರಿಗಳು ಅಲ್ಪಾವಧಿಯ ಅಥವಾ ದೀರ್ಘಾವಧಿಯದ್ದಾಗಿರಬಹುದು.",

          points: [
            "ಸ್ಪಷ್ಟವಾದ ಹಣಕಾಸಿನ ಗುರಿಯನ್ನು ಹೊಂದಿಸಿ.",
            "ಎಷ್ಟು ಹಣ ಬೇಕು ಎಂದು ನಿರ್ಧರಿಸಿ.",
            "ಸಾಧ್ಯವಾದರೆ ಗುರಿಯ ದಿನಾಂಕ ನಿಗದಿಪಡಿಸಿ.",
            "ನಿಯಮಿತವಾಗಿ ಹಣ ಉಳಿಸಿ.",
            "ನಿಮ್ಮ ಪ್ರಗತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ."
          ],

          example:
            "ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿಗೆ ಕೋರ್ಸ್‌ಗಾಗಿ ₹2,000 ಬೇಕಿದ್ದರೆ, ಅವನು ಸ್ವಲ್ಪ ಸ್ವಲ್ಪವಾಗಿ ಹಣ ಉಳಿಸಿ ₹2,000 ಗುರಿಯನ್ನು ತಲುಪಬಹುದು.",

          visual: "🎯 ಗುರಿ ₹2,000 → 💰 ಉಳಿತಾಯ → 📈 ಪ್ರಗತಿ"
        },

        {
          icon: "⚠️",
          title: "9. ಸಾಮಾನ್ಯ ಬಜೆಟ್ ತಪ್ಪುಗಳು",

          paragraph:
            "ಬಜೆಟ್ ಉಪಯುಕ್ತವಾಗಬೇಕಾದರೆ ಅದನ್ನು ಅನುಸರಿಸಿ ಪರಿಶೀಲಿಸಬೇಕು. ಆದಾಯಕ್ಕಿಂತ ಹೆಚ್ಚು ಖರ್ಚು ಮಾಡುವುದು, ಸಣ್ಣ ಖರ್ಚುಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸುವುದು ಮತ್ತು ಉಳಿತಾಯ ಮಾಡದಿರುವುದು ಸಾಮಾನ್ಯ ತಪ್ಪುಗಳಾಗಿವೆ.",

          points: [
            "ಆದಾಯಕ್ಕಿಂತ ಹೆಚ್ಚು ಖರ್ಚು ಮಾಡುವುದು.",
            "ಸಣ್ಣ ಖರ್ಚುಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸುವುದು.",
            "ಹಣವನ್ನು ಉಳಿಸದಿರುವುದು.",
            "ಯೋಜನೆ ಇಲ್ಲದೆ ವಸ್ತುಗಳನ್ನು ಖರೀದಿಸುವುದು.",
            "ಖರ್ಚುಗಳನ್ನು ದಾಖಲಿಸದಿರುವುದು.",
            "ಬಜೆಟ್ ಅನ್ನು ಪರಿಶೀಲಿಸದಿರುವುದು."
          ],

          example:
            "ವಿದ್ಯಾರ್ಥಿಯ ಆದಾಯ ₹5,000 ಆದರೆ ಅವನು ₹5,500 ಖರ್ಚು ಮಾಡಿದರೆ, ಅವನು ತನ್ನ ಆದಾಯಕ್ಕಿಂತ ₹500 ಹೆಚ್ಚು ಖರ್ಚು ಮಾಡಿದ್ದಾನೆ.",

          visual: "⚠️ ಆದಾಯ ₹5,000 < ಖರ್ಚು ₹5,500"
        },

        {
          icon: "🧮",
          title: "10. ನೈಜ ಜೀವನದ ವಿದ್ಯಾರ್ಥಿ ಬಜೆಟ್",

          paragraph:
            "ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿಗೆ ತಿಂಗಳಿಗೆ ₹5,000 ಇದೆ ಎಂದು ಊಹಿಸೋಣ. ಆ ಹಣವನ್ನು ಅಗತ್ಯಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ವಿವಿಧ ವಿಭಾಗಗಳಿಗೆ ಹಂಚಬಹುದು. ಪ್ರತಿಯೊಬ್ಬರ ಅಗತ್ಯಗಳು ವಿಭಿನ್ನವಾಗಿರುವುದರಿಂದ ಮೊತ್ತಗಳು ಬದಲಾಗಬಹುದು. ಮುಖ್ಯವಾದುದು ಖರ್ಚು ಮಾಡುವ ಮೊದಲು ಯೋಜಿಸುವುದು.",

          points: [
            "ಒಟ್ಟು ಲಭ್ಯವಿರುವ ಹಣವನ್ನು ಮೊದಲು ತಿಳಿದುಕೊಳ್ಳಿ.",
            "ಅಗತ್ಯ ಖರ್ಚುಗಳಿಗೆ ಮೊದಲು ಆದ್ಯತೆ ನೀಡಿ.",
            "ಸ್ವಲ್ಪ ಹಣವನ್ನು ಉಳಿತಾಯಕ್ಕೆ ಇಡಿ.",
            "ಮನರಂಜನೆಗೆ ಸೂಕ್ತವಾದ ಮಿತಿಯನ್ನು ಇಡಿ.",
            "ಖರ್ಚು ಬದಲಾದರೆ ಬಜೆಟ್ ಅನ್ನು ಪರಿಶೀಲಿಸಿ."
          ],

          example:
            "ವಿದ್ಯಾರ್ಥಿಗೆ ತಿಂಗಳಿಗೆ ₹5,000 ಇದ್ದರೆ, ಅದನ್ನು ಆಹಾರ, ಸಾರಿಗೆ, ಶಿಕ್ಷಣ, ಮನರಂಜನೆ, ಉಳಿತಾಯ ಮತ್ತು ತುರ್ತು ನಿಧಿಗೆ ಹಂಚಬಹುದು.",

          budget: [
            ["ಆಹಾರ", "₹1,500"],
            ["ಸಾರಿಗೆ", "₹800"],
            ["ಶಿಕ್ಷಣ", "₹700"],
            ["ಮನರಂಜನೆ", "₹500"],
            ["ಉಳಿತಾಯ", "₹1,000"],
            ["ತುರ್ತು ನಿಧಿ", "₹500"]
          ]
        }
      ],

      quizTitle: "🎓 ನಿಮ್ಮ ಜ್ಞಾನವನ್ನು ಪರೀಕ್ಷಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?",
      quizText:
        "ನೀವು ಬಜೆಟ್ ಪಾಠವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ. ಈಗ ನೀವು ಕಲಿತದ್ದನ್ನು ಪರೀಕ್ಷಿಸಿ.",
      quiz: "10 ಪ್ರಶ್ನೆಗಳ ರಸಪ್ರಶ್ನೆ ಪ್ರಾರಂಭಿಸಿ"
    },

    // =====================================================
    // HINDI
    // =====================================================

    Hindi: {
      title: "बजट बनाने की पूरी जानकारी",

      intro:
        "बजट आपके पैसे की योजना बनाने का एक तरीका है। यह आय को समझने, खर्चों को नियंत्रित करने, पैसे बचाने और वित्तीय लक्ष्यों को पूरा करने में मदद करता है।",

      sections: [
        {
          icon: "💰",
          title: "1. बजट क्या है?",

          paragraph:
            "बजट का मतलब है पैसा खर्च करने से पहले उसकी योजना बनाना। इसमें आपकी आय, खर्च और बचत शामिल होती है। बजट बनाने से बिना योजना के पैसे खर्च करने से बचने और बेहतर वित्तीय निर्णय लेने में मदद मिलती है।",

          points: [
            "बजट आपके पैसे की योजना है।",
            "इसमें आय, खर्च और बचत शामिल हैं।",
            "यह अनावश्यक खर्चों को नियंत्रित करने में मदद करता है।",
            "यह भविष्य की जरूरतों के लिए पैसे बचाने में मदद करता है।",
            "यह वित्तीय लक्ष्यों को पूरा करने में मदद करता है।"
          ],

          example:
            "एक छात्र को हर महीने ₹5,000 मिलते हैं। वह ₹1,500 भोजन, ₹800 परिवहन, ₹700 शिक्षा और ₹500 मनोरंजन के लिए रख सकता है और बाकी पैसे बचत तथा अन्य जरूरतों के लिए रख सकता है।",

          visual: "💰 आय → 📋 योजना → 💳 खर्च → 🏦 बचत"
        },

        {
          icon: "💵",
          title: "2. आय को समझना",

          paragraph:
            "आय वह पैसा है जो आपको प्राप्त होता है। छात्रों के लिए आय पॉकेट मनी या परिवार से मिलने वाला पैसा हो सकता है। काम करने वाले लोगों के लिए आय वेतन या व्यवसाय से हो सकती है। अपनी कुल आय को जानना बजट बनाने का पहला कदम है।",

          points: [
            "आय वह पैसा है जो आपको मिलता है।",
            "वेतन आय का एक स्रोत है।",
            "छात्रों के लिए पॉकेट मनी आय हो सकती है।",
            "व्यवसाय से भी आय प्राप्त होती है।",
            "आय जानने से खर्च की योजना बनाना आसान होता है।"
          ],

          example:
            "एक छात्र को परिवार से हर महीने ₹5,000 मिलते हैं। यह ₹5,000 उसकी मासिक आय है।",

          visual: "💵 मासिक आय = ₹5,000"
        },

        {
          icon: "🏠",
          title: "3. जरूरतें और इच्छाएं",

          paragraph:
            "बजट बनाते समय जरूरतों और इच्छाओं के बीच अंतर समझना बहुत महत्वपूर्ण है। जरूरतें वे चीजें हैं जो दैनिक जीवन के लिए जरूरी हैं। इच्छाएं वे चीजें हैं जिन्हें हम चाहते हैं लेकिन उनके बिना भी रह सकते हैं।",

          points: [
            "जरूरतें दैनिक जीवन के लिए आवश्यक हैं।",
            "इच्छाएं ऐसी चीजें हैं जिन्हें हम चाहते हैं।",
            "भोजन और शिक्षा जरूरतों के उदाहरण हैं।",
            "गेम और मनोरंजन इच्छाओं के उदाहरण हैं।",
            "पहले जरूरतों को प्राथमिकता देनी चाहिए।"
          ],

          example:
            "अगर आपके पास केवल ₹500 हैं और ₹400 की किताब खरीदनी जरूरी है, तो किताब खरीदना ₹400 मनोरंजन पर खर्च करने से अधिक जरूरी है।",

          visual: "🏠 जरूरतें        🎮 इच्छाएं"
        },

        {
          icon: "🧾",
          title: "4. खर्चों को समझना",

          paragraph:
            "जिन चीजों पर आप पैसा खर्च करते हैं उन्हें खर्च कहा जाता है। कुछ खर्च हर महीने लगभग समान रहते हैं जबकि कुछ खर्च बदलते रहते हैं। खर्चों को रिकॉर्ड करने से आपको पता चलता है कि आपका पैसा कहाँ जा रहा है।",

          points: [
            "भोजन एक खर्च है।",
            "परिवहन एक खर्च है।",
            "शिक्षा पर पैसा खर्च हो सकता है।",
            "मनोरंजन पर भी पैसा खर्च हो सकता है।",
            "छोटे खर्च समय के साथ बड़ी राशि बन सकते हैं।"
          ],

          example:
            "अगर आप हर दिन ₹50 स्नैक्स पर खर्च करते हैं, तो यह छोटी राशि लग सकती है। लेकिन हर दिन होने वाला खर्च महीने के अंत में बड़ी राशि बन सकता है।",

          visual: "🧾 भोजन + 🚌 परिवहन + 📚 शिक्षा + 🎮 मनोरंजन"
        },

        {
          icon: "📋",
          title: "5. बजट कैसे बनाएं?",

          paragraph:
            "बजट बनाना कठिन नहीं है। सबसे पहले अपनी कुल आय पता करें। फिर अपने खर्चों की सूची बनाएं। इसके बाद तय करें कि कितना पैसा बचाना है और अलग-अलग खर्चों के लिए उचित सीमा तय करें।",

          points: [
            "अपनी कुल आय की गणना करें।",
            "सभी खर्च लिखें।",
            "जरूरतों और इच्छाओं को अलग करें।",
            "बचत की राशि तय करें।",
            "खर्च की सीमा तय करें।",
            "वास्तविक खर्च रिकॉर्ड करें।",
            "महीने के अंत में बजट की समीक्षा करें।"
          ],

          example:
            "₹5,000 वाले छात्र को पहले भोजन, परिवहन और शिक्षा जैसे जरूरी खर्चों की योजना बनानी चाहिए। इसके बाद मनोरंजन और बचत के लिए पैसे अलग किए जा सकते हैं।",

          visual: "1️⃣ आय → 2️⃣ खर्च → 3️⃣ बचत → 4️⃣ समीक्षा"
        },

        {
          icon: "🏦",
          title: "6. बचत और आपातकालीन निधि",

          paragraph:
            "बचत का मतलब है सारा पैसा तुरंत खर्च न करके कुछ पैसा भविष्य के लिए अलग रखना। आपातकालीन निधि अचानक आने वाले खर्चों के लिए रखा गया पैसा है। छोटी राशि से शुरू करना भी बचत की अच्छी आदत बना सकता है।",

          points: [
            "अपनी आय का कुछ हिस्सा बचाएं।",
            "बचत को अलग रखें।",
            "बचत भविष्य के लक्ष्यों में मदद करती है।",
            "आपातकालीन निधि अचानक आने वाले खर्चों में मदद कर सकती है।",
            "नियमित बचत अच्छी वित्तीय आदत बनाती है।"
          ],

          example:
            "अगर एक छात्र को ₹5,000 मिलते हैं, तो वह पूरा पैसा खर्च करने के बजाय ₹1,000 भविष्य की जरूरतों के लिए बचा सकता है।",

          visual: "💵 ₹5,000 → 🏦 ₹1,000 बचत + 💳 ₹4,000 खर्च"
        },

        {
          icon: "📊",
          title: "7. अपने खर्चों को रिकॉर्ड करें",

          paragraph:
            "खर्चों को रिकॉर्ड करने का मतलब है कि आप जो भी पैसा खर्च करते हैं उसे लिखना। इसे नोटबुक या डिजिटल रिकॉर्ड में किया जा सकता है। इससे अनावश्यक खर्चों को पहचानने में मदद मिलती है।",

          points: [
            "रोजाना के खर्च रिकॉर्ड करें।",
            "जरूरत पड़ने पर बिल संभालकर रखें।",
            "अपने खर्चों की नियमित समीक्षा करें।",
            "अनावश्यक खर्च पहचानें।",
            "वास्तविक खर्च की तुलना बजट से करें।"
          ],

          example:
            "सोमवार: भोजन ₹100, मंगलवार: बस ₹40 और बुधवार: मनोरंजन ₹200। इन खर्चों को लिखने से छात्र को पता चलेगा कि पैसा कहाँ जा रहा है।",

          visual: "📅 सोम ₹100 → मंगल ₹40 → बुध ₹200"
        },

        {
          icon: "🎯",
          title: "8. वित्तीय लक्ष्य बनाएं",

          paragraph:
            "वित्तीय लक्ष्य पैसे से संबंधित एक लक्ष्य होता है। लक्ष्य बनाने से आपको पता चलता है कि आपको पैसे क्यों बचाने हैं। लक्ष्य छोटे समय या लंबे समय के हो सकते हैं।",

          points: [
            "एक स्पष्ट वित्तीय लक्ष्य बनाएं।",
            "तय करें कि कितने पैसे चाहिए।",
            "जरूरत हो तो लक्ष्य की तारीख तय करें।",
            "नियमित रूप से पैसे बचाएं।",
            "अपनी प्रगति को देखें।"
          ],

          example:
            "अगर किसी छात्र को एक कोर्स के लिए ₹2,000 चाहिए, तो वह नियमित रूप से थोड़े-थोड़े पैसे बचाकर ₹2,000 का लक्ष्य पूरा कर सकता है।",

          visual: "🎯 लक्ष्य ₹2,000 → 💰 बचत → 📈 प्रगति"
        },

        {
          icon: "⚠️",
          title: "9. बजट की सामान्य गलतियां",

          paragraph:
            "बजट तभी उपयोगी होता है जब हम उसका पालन करें और समय-समय पर उसकी समीक्षा करें। आय से अधिक खर्च करना, छोटे खर्चों को नजरअंदाज करना और बचत न करना सामान्य गलतियां हैं।",

          points: [
            "आय से अधिक खर्च करना।",
            "छोटे खर्चों को नजरअंदाज करना।",
            "पैसे की बचत न करना।",
            "बिना योजना के चीजें खरीदना।",
            "खर्चों को रिकॉर्ड न करना।",
            "बजट की समीक्षा न करना।"
          ],

          example:
            "अगर छात्र की आय ₹5,000 है लेकिन वह ₹5,500 खर्च करता है, तो उसने अपनी आय से ₹500 अधिक खर्च किया है।",

          visual: "⚠️ आय ₹5,000 < खर्च ₹5,500"
        },

        {
          icon: "🧮",
          title: "10. वास्तविक जीवन का छात्र बजट",

          paragraph:
            "मान लीजिए एक छात्र के पास हर महीने ₹5,000 हैं। वह अपनी जरूरतों के अनुसार इस पैसे को अलग-अलग भागों में बांट सकता है। हर व्यक्ति की जरूरतें अलग होती हैं, इसलिए राशि बदल सकती है। सबसे महत्वपूर्ण बात खर्च करने से पहले योजना बनाना है।",

          points: [
            "कुल उपलब्ध पैसे को पहले जानें।",
            "पहले जरूरी खर्चों को प्राथमिकता दें।",
            "कुछ पैसा बचत के लिए रखें।",
            "मनोरंजन के लिए उचित सीमा रखें।",
            "खर्च बदलने पर बजट की समीक्षा करें।"
          ],

          example:
            "एक छात्र के पास ₹5,000 हैं। वह भोजन, परिवहन, शिक्षा, मनोरंजन, बचत और आपातकालीन निधि के लिए पैसा अलग कर सकता है।",

          budget: [
            ["भोजन", "₹1,500"],
            ["परिवहन", "₹800"],
            ["शिक्षा", "₹700"],
            ["मनोरंजन", "₹500"],
            ["बचत", "₹1,000"],
            ["आपातकालीन निधि", "₹500"]
          ]
        }
      ],

      quizTitle: "🎓 क्या आप अपना ज्ञान जांचने के लिए तैयार हैं?",
      quizText:
        "आपने बजट का पाठ पूरा कर लिया है। अब आपने जो सीखा है उसका परीक्षण करें।",
      quiz: "10 प्रश्नों की क्विज़ शुरू करें"
    },

    // =====================================================
    // TELUGU
    // =====================================================

    Telugu: {
      title: "బడ్జెట్ గురించి పూర్తి మార్గదర్శకం",

      intro:
        "బడ్జెట్ అంటే మీ డబ్బును ఎలా ఉపయోగించాలో ముందుగా ప్రణాళిక చేసుకోవడం. ఇది ఆదాయాన్ని అర్థం చేసుకోవడానికి, ఖర్చులను నియంత్రించడానికి, డబ్బును పొదుపు చేయడానికి మరియు ఆర్థిక లక్ష్యాలను సాధించడానికి సహాయపడుతుంది.",

      sections: [
        {
          icon: "💰",
          title: "1. బడ్జెట్ అంటే ఏమిటి?",

          paragraph:
            "బడ్జెట్ అంటే డబ్బును ఖర్చు చేసే ముందు దాన్ని ఎలా ఉపయోగించాలో ప్రణాళిక చేసుకోవడం. ఇందులో మీ ఆదాయం, ఖర్చులు మరియు పొదుపు ఉంటాయి. బడ్జెట్ చేయడం వల్ల ప్రణాళిక లేకుండా డబ్బు ఖర్చు చేయకుండా ఉండవచ్చు.",

          points: [
            "బడ్జెట్ మీ డబ్బుకు సంబంధించిన ప్రణాళిక.",
            "ఇందులో ఆదాయం, ఖర్చులు మరియు పొదుపు ఉంటాయి.",
            "అనవసరమైన ఖర్చులను నియంత్రించడంలో సహాయపడుతుంది.",
            "భవిష్యత్ అవసరాల కోసం డబ్బు పొదుపు చేయడంలో సహాయపడుతుంది.",
            "ఆర్థిక లక్ష్యాలను సాధించడంలో సహాయపడుతుంది."
          ],

          example:
            "ఒక విద్యార్థికి నెలకు ₹5,000 వస్తుందని అనుకుందాం. అతను ఆహారం కోసం ₹1,500, రవాణా కోసం ₹800, విద్య కోసం ₹700 మరియు వినోదం కోసం ₹500 కేటాయించి మిగిలిన డబ్బును పొదుపు చేయవచ్చు.",

          visual: "💰 ఆదాయం → 📋 ప్రణాళిక → 💳 ఖర్చు → 🏦 పొదుపు"
        },

        {
          icon: "💵",
          title: "2. ఆదాయాన్ని అర్థం చేసుకోవడం",

          paragraph:
            "ఆదాయం అంటే మీరు పొందే డబ్బు. విద్యార్థులకు ఆదాయం పాకెట్ మనీ లేదా కుటుంబం నుండి వచ్చే డబ్బు కావచ్చు. ఉద్యోగం చేసే వారికి జీతం లేదా వ్యాపారం ద్వారా ఆదాయం రావచ్చు. మీ మొత్తం ఆదాయాన్ని తెలుసుకోవడం బడ్జెట్ తయారు చేయడంలో మొదటి దశ.",

          points: [
            "ఆదాయం అంటే మీరు పొందే డబ్బు.",
            "జీతం ఆదాయానికి ఒక ఉదాహరణ.",
            "విద్యార్థులకు పాకెట్ మనీ ఆదాయం కావచ్చు.",
            "వ్యాపారం ద్వారా కూడా ఆదాయం వస్తుంది.",
            "ఆదాయం తెలుసుకుంటే ఖర్చులను ప్రణాళిక చేసుకోవచ్చు."
          ],

          example:
            "ఒక విద్యార్థికి కుటుంబం నుండి ప్రతి నెల ₹5,000 వస్తుంది. ఈ ₹5,000 అతని నెలవారీ ఆదాయం.",

          visual: "💵 నెలవారీ ఆదాయం = ₹5,000"
        },

        {
          icon: "🏠",
          title: "3. అవసరాలు మరియు కోరికలు",

          paragraph:
            "బడ్జెట్ తయారు చేసేటప్పుడు అవసరాలు మరియు కోరికల మధ్య తేడాను అర్థం చేసుకోవడం చాలా ముఖ్యం. అవసరాలు రోజువారీ జీవితానికి అవసరమైన వస్తువులు. కోరికలు మనకు కావాలనిపించే కానీ తప్పనిసరి కాని వస్తువులు.",

          points: [
            "అవసరాలు రోజువారీ జీవితానికి ముఖ్యమైనవి.",
            "కోరికలు మనకు కావాలనిపించే వస్తువులు.",
            "ఆహారం మరియు విద్య అవసరాలకు ఉదాహరణలు.",
            "గేమ్స్ మరియు వినోదం కోరికలకు ఉదాహరణలు.",
            "ముందుగా అవసరాలకు ప్రాధాన్యత ఇవ్వాలి."
          ],

          example:
            "మీ దగ్గర ₹500 మాత్రమే ఉండి ₹400 విలువైన పుస్తకం అవసరమైతే, ₹400 వినోదానికి ఖర్చు చేయడం కంటే పుస్తకం కొనడం అవసరం.",

          visual: "🏠 అవసరాలు        🎮 కోరికలు"
        },

        {
          icon: "🧾",
          title: "4. ఖర్చులను అర్థం చేసుకోవడం",

          paragraph:
            "మీరు డబ్బు ఖర్చు చేసే ప్రతి విషయం ఖర్చు అవుతుంది. కొన్ని ఖర్చులు ప్రతి నెలా దాదాపు ఒకే విధంగా ఉంటాయి. మరికొన్ని ఖర్చులు మారుతూ ఉంటాయి. ఖర్చులను నమోదు చేయడం ద్వారా మీ డబ్బు ఎక్కడ ఖర్చవుతుందో తెలుసుకోవచ్చు.",

          points: [
            "ఆహారం ఒక ఖర్చు.",
            "రవాణా ఒక ఖర్చు.",
            "విద్య కోసం డబ్బు ఖర్చవుతుంది.",
            "వినోదం కోసం కూడా డబ్బు ఖర్చవుతుంది.",
            "చిన్న ఖర్చులు కాలక్రమంలో పెద్ద మొత్తంగా మారవచ్చు."
          ],

          example:
            "ప్రతిరోజూ ₹50 స్నాక్స్ కోసం ఖర్చు చేస్తే అది చిన్న మొత్తంగా కనిపించవచ్చు. కానీ ప్రతిరోజూ చేసే ఖర్చులు నెల చివరికి పెద్ద మొత్తంగా మారవచ్చు.",

          visual: "🧾 ఆహారం + 🚌 రవాణా + 📚 విద్య + 🎮 వినోదం"
        },

        {
          icon: "📋",
          title: "5. బడ్జెట్ ఎలా తయారు చేయాలి?",

          paragraph:
            "బడ్జెట్ తయారు చేయడం కష్టం కాదు. మొదట మీ మొత్తం ఆదాయాన్ని తెలుసుకోండి. తర్వాత మీ ఖర్చులను రాయండి. ఆ తర్వాత ఎంత డబ్బు పొదుపు చేయాలో నిర్ణయించి, వివిధ ఖర్చులకు పరిమితులు పెట్టండి.",

          points: [
            "మీ మొత్తం ఆదాయాన్ని లెక్కించండి.",
            "అన్ని ఖర్చులను రాయండి.",
            "అవసరాలు మరియు కోరికలను వేరు చేయండి.",
            "పొదుపు మొత్తాన్ని నిర్ణయించండి.",
            "ఖర్చులకు పరిమితులు పెట్టండి.",
            "నిజమైన ఖర్చులను నమోదు చేయండి.",
            "నెల చివరలో బడ్జెట్‌ను సమీక్షించండి."
          ],

          example:
            "₹5,000 ఉన్న విద్యార్థి ముందుగా ఆహారం, రవాణా మరియు విద్య వంటి అవసరమైన ఖర్చులను ప్రణాళిక చేసుకోవాలి. ఆ తర్వాత వినోదం మరియు పొదుపు కోసం డబ్బును కేటాయించవచ్చు.",

          visual: "1️⃣ ఆదాయం → 2️⃣ ఖర్చులు → 3️⃣ పొదుపు → 4️⃣ సమీక్ష"
        },

        {
          icon: "🏦",
          title: "6. పొదుపు మరియు అత్యవసర నిధి",

          paragraph:
            "పొదుపు అంటే మొత్తం డబ్బును వెంటనే ఖర్చు చేయకుండా కొంత డబ్బును భవిష్యత్తు కోసం ఉంచడం. అత్యవసర నిధి అనుకోని ఖర్చుల కోసం ఉంచే డబ్బు. చిన్న మొత్తంతో ప్రారంభించినా పొదుపు మంచి అలవాటుగా మారుతుంది.",

          points: [
            "మీ ఆదాయంలో కొంత భాగాన్ని పొదుపు చేయండి.",
            "పొదుపు డబ్బును వేరుగా ఉంచండి.",
            "భవిష్యత్ లక్ష్యాలకు పొదుపు సహాయపడుతుంది.",
            "అనుకోని ఖర్చులకు అత్యవసర నిధి ఉపయోగపడుతుంది.",
            "క్రమం తప్పకుండా పొదుపు చేయడం మంచి అలవాటు."
          ],

          example:
            "ఒక విద్యార్థికి ₹5,000 వస్తే మొత్తం ఖర్చు చేయకుండా ₹1,000 భవిష్యత్ అవసరాల కోసం పొదుపు చేయవచ్చు.",

          visual: "💵 ₹5,000 → 🏦 ₹1,000 పొదుపు + 💳 ₹4,000 ఖర్చు"
        },

        {
          icon: "📊",
          title: "7. మీ ఖర్చులను నమోదు చేయండి",

          paragraph:
            "ఖర్చులను నమోదు చేయడం అంటే మీరు ఖర్చు చేసే డబ్బును రాయడం. దీనిని నోట్‌బుక్‌లో లేదా డిజిటల్‌గా చేయవచ్చు. ఖర్చులను నమోదు చేయడం ద్వారా అనవసరమైన ఖర్చులను గుర్తించవచ్చు.",

          points: [
            "రోజువారీ ఖర్చులను నమోదు చేయండి.",
            "అవసరమైతే బిల్లులను భద్రపరచండి.",
            "మీ ఖర్చులను క్రమం తప్పకుండా పరిశీలించండి.",
            "అనవసరమైన ఖర్చులను గుర్తించండి.",
            "నిజమైన ఖర్చులను బడ్జెట్‌తో పోల్చండి."
          ],

          example:
            "సోమవారం ఆహారం ₹100, మంగళవారం బస్ ₹40 మరియు బుధవారం వినోదం ₹200 ఖర్చు అయితే, వీటిని నమోదు చేయడం ద్వారా డబ్బు ఎక్కడ ఖర్చవుతుందో తెలుసుకోవచ్చు.",

          visual: "📅 సోమ ₹100 → మంగళ ₹40 → బుధ ₹200"
        },

        {
          icon: "🎯",
          title: "8. ఆర్థిక లక్ష్యాలను నిర్ణయించండి",

          paragraph:
            "ఆర్థిక లక్ష్యం అంటే డబ్బుకు సంబంధించిన ఒక లక్ష్యం. లక్ష్యాలను నిర్ణయించడం ద్వారా డబ్బును ఎందుకు పొదుపు చేయాలో స్పష్టంగా తెలుస్తుంది. లక్ష్యాలు స్వల్పకాలిక లేదా దీర్ఘకాలికంగా ఉండవచ్చు.",

          points: [
            "స్పష్టమైన ఆర్థిక లక్ష్యాన్ని నిర్ణయించండి.",
            "ఎంత డబ్బు అవసరమో నిర్ణయించండి.",
            "అవసరమైతే లక్ష్య తేదీని నిర్ణయించండి.",
            "క్రమం తప్పకుండా డబ్బు పొదుపు చేయండి.",
            "మీ పురోగతిని పరిశీలించండి."
          ],

          example:
            "ఒక విద్యార్థికి కోర్సు కోసం ₹2,000 అవసరమైతే, అతను క్రమంగా కొంత కొంత డబ్బు పొదుపు చేసి ₹2,000 లక్ష్యాన్ని చేరుకోవచ్చు.",

          visual: "🎯 లక్ష్యం ₹2,000 → 💰 పొదుపు → 📈 పురోగతి"
        },

        {
          icon: "⚠️",
          title: "9. సాధారణ బడ్జెట్ తప్పులు",

          paragraph:
            "బడ్జెట్ ఉపయోగకరంగా ఉండాలంటే దాన్ని పాటించి, క్రమం తప్పకుండా పరిశీలించాలి. ఆదాయం కంటే ఎక్కువ ఖర్చు చేయడం, చిన్న ఖర్చులను పట్టించుకోకపోవడం మరియు పొదుపు చేయకపోవడం సాధారణ తప్పులు.",

          points: [
            "ఆదాయం కంటే ఎక్కువ ఖర్చు చేయడం.",
            "చిన్న ఖర్చులను పట్టించుకోకపోవడం.",
            "డబ్బును పొదుపు చేయకపోవడం.",
            "ప్రణాళిక లేకుండా వస్తువులను కొనడం.",
            "ఖర్చులను నమోదు చేయకపోవడం.",
            "బడ్జెట్‌ను సమీక్షించకపోవడం."
          ],

          example:
            "ఒక విద్యార్థి ఆదాయం ₹5,000 అయితే కానీ ₹5,500 ఖర్చు చేస్తే, అతను తన ఆదాయం కంటే ₹500 ఎక్కువ ఖర్చు చేశాడు.",

          visual: "⚠️ ఆదాయం ₹5,000 < ఖర్చు ₹5,500"
        },

        {
          icon: "🧮",
          title: "10. నిజ జీవిత విద్యార్థి బడ్జెట్",

          paragraph:
            "ఒక విద్యార్థికి నెలకు ₹5,000 ఉందని అనుకుందాం. అతను తన అవసరాలకు అనుగుణంగా ఈ డబ్బును వివిధ భాగాలుగా విభజించవచ్చు. ప్రతి ఒక్కరి అవసరాలు వేర్వేరుగా ఉంటాయి కాబట్టి మొత్తాలు మారవచ్చు. ఖర్చు చేసే ముందు ప్రణాళిక చేసుకోవడం ముఖ్యమైన విషయం.",

          points: [
            "మొత్తం అందుబాటులో ఉన్న డబ్బును ముందుగా తెలుసుకోండి.",
            "ముందుగా అవసరమైన ఖర్చులకు ప్రాధాన్యత ఇవ్వండి.",
            "కొంత డబ్బును పొదుపు కోసం ఉంచండి.",
            "వినోదానికి తగిన పరిమితిని పెట్టండి.",
            "ఖర్చులు మారితే బడ్జెట్‌ను సమీక్షించండి."
          ],

          example:
            "ఒక విద్యార్థికి ₹5,000 ఉంటే, ఆహారం, రవాణా, విద్య, వినోదం, పొదుపు మరియు అత్యవసర నిధి కోసం డబ్బును కేటాయించవచ్చు.",

          budget: [
            ["ఆహారం", "₹1,500"],
            ["రవాణా", "₹800"],
            ["విద్య", "₹700"],
            ["వినోదం", "₹500"],
            ["పొదుపు", "₹1,000"],
            ["అత్యవసర నిధి", "₹500"]
          ]
        }
      ],

      quizTitle: "🎓 మీ జ్ఞానాన్ని పరీక్షించడానికి సిద్ధంగా ఉన్నారా?",
      quizText:
        "మీరు బడ్జెట్ పాఠాన్ని పూర్తి చేశారు. ఇప్పుడు మీరు నేర్చుకున్నదాన్ని పరీక్షించండి.",
      quiz: "10 ప్రశ్నల క్విజ్ ప్రారంభించండి"
    }
  };

  const lesson = lessons[language] || lessons.English;

  return (
    <div className="budget-lesson">

      {/* =========================
          HEADER
      ========================= */}

      <div className="lesson-header">
        <div className="lesson-icon">💰</div>

        <h1>{lesson.title}</h1>

        <p>{lesson.intro}</p>
      </div>

      {/* =========================
          LESSON SECTIONS
      ========================= */}

      {lesson.sections &&
        lesson.sections.map((section, index) => (
          <div className="lesson-section" key={index}>

            {/* Icon */}
            <div className="section-icon">
              {section.icon}
            </div>

            <div className="section-content">

              {/* Title */}
              <h2>{section.title}</h2>

              {/* Paragraph */}
              <div className="lesson-paragraph">
                <h3>📖 {currentLabels.explanation}</h3>
                <p>{section.paragraph}</p>
              </div>

              {/* Important Points */}
              {section.points && (
                <div className="lesson-points">
                  <h3>📌 {currentLabels.points}</h3>

                  <ul>
                    {section.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Example */}
              {section.example && (
                <div className="real-example">
                  <h3>🌍 {currentLabels.example}</h3>
                  <p>{section.example}</p>
                </div>
              )}

              {/* Visual */}
              {section.visual && (
                <div className="lesson-visual">
                  <span>{section.visual}</span>
                </div>
              )}

              {/* Steps */}
              {section.steps && (
                <div className="lesson-steps">
                  <h3>📋 {currentLabels.steps}</h3>

                  {section.steps.map((step, i) => (
                    <div className="step" key={i}>
                      <span>{i + 1}</span>
                      <p>{step}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Mistakes */}
              {section.mistakes && (
                <div className="mistakes">
                  <h3>⚠️ {currentLabels.mistakes}</h3>

                  <ul>
                    {section.mistakes.map((mistake, i) => (
                      <li key={i}>{mistake}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Budget Table */}
              {section.budget && (
                <div className="budget-table">

                  {section.budget.map((item, i) => (
                    <div className="budget-row" key={i}>
                      <span>{item[0]}</span>
                      <strong>{item[1]}</strong>
                    </div>
                  ))}

                  <div className="budget-total">
                    <span>Total</span>
                    <strong>₹5,000</strong>
                  </div>

                </div>
              )}

            </div>
          </div>
        ))}

      {/* =========================
          QUIZ
      ========================= */}

      <div className="quiz-start">

        <h2>{lesson.quizTitle}</h2>

        <p>{lesson.quizText}</p>

        <button onClick={() => navigate("/quiz")}>
          {lesson.quiz}
        </button>

      </div>

    </div>
  );
}

export default Lesson;
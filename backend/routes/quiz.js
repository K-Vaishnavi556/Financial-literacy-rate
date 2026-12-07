const express = require("express");
const router = express.Router();
const db = require("../database");

// Save quiz result
router.post("/", (req, res) => {
  const { topic, score, totalQuestions } = req.body;

  if (
    !topic ||
    !Number.isInteger(score) ||
    !Number.isInteger(totalQuestions) ||
    totalQuestions <= 0 ||
    score < 0 ||
    score > totalQuestions
  ) {
    return res.status(400).json({
      message: "Invalid quiz result"
    });
  }

  const result = db.prepare(`
    INSERT INTO quiz_results
    (topic, score, total_questions)
    VALUES (?, ?, ?)
  `).run(topic, score, totalQuestions);

  res.json({
    message: "Quiz result saved successfully",
    id: result.lastInsertRowid
  });
});

// Get all quiz results
router.get("/", (req, res) => {
  const results = db.prepare(
    "SELECT * FROM quiz_results ORDER BY id DESC"
  ).all();

  res.json(results);
});

module.exports = router;
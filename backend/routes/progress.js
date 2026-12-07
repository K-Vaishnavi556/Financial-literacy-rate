const express = require("express");
const router = express.Router();
const db = require("../database");

// Get all learning progress
router.get("/", (req, res) => {
  const progress = db.prepare(
    "SELECT * FROM progress"
  ).all();

  res.json(progress);
});

// Mark a topic as completed
router.post("/", (req, res) => {
  const { topic, completed } = req.body;

  if (!topic || typeof completed !== "boolean") {
    return res.status(400).json({
      message: "Topic and completed status are required"
    });
  }

  db.prepare(`
    INSERT INTO progress (topic, completed, updated_at)
    VALUES (?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(topic) DO UPDATE SET
      completed = excluded.completed,
      updated_at = CURRENT_TIMESTAMP
  `).run(topic, completed ? 1 : 0);

  res.json({ message: "Progress saved successfully" });
});
router.delete("/reset", (req, res) => {
  db.prepare("DELETE FROM progress").run();
  res.json({ message: "Progress reset successfully" });
});

module.exports = router;
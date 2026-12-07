const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Import API routes
const progressRoutes = require("./routes/progress");
const quizRoutes = require("./routes/quiz");

// Connect routes
app.use("/api/progress", progressRoutes);
app.use("/api/quiz", quizRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("Financial Literacy Backend is running!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
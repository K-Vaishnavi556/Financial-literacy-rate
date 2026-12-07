const API_URL = "http://localhost:5000/api";

// Save completed topic
export async function saveProgress(topic) {
  const response = await fetch(`${API_URL}/progress`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      topic,
      completed: true,
    }),
  });

  if (!response.ok) {
    throw new Error("Could not save progress");
  }

  return response.json();
}

// Save quiz score
export async function saveQuizResult(topic, score, totalQuestions) {
  const response = await fetch(`${API_URL}/quiz`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      topic,
      score,
      totalQuestions,
    }),
  });

  if (!response.ok) {
    throw new Error("Could not save quiz result");
  }

  return response.json();
}

// Get learning progress
export async function getProgress() {
  const response = await fetch(`${API_URL}/progress`);

  if (!response.ok) {
    throw new Error("Could not load progress");
  }

  return response.json();
}
export async function clearProgress() {
  const response = await fetch(`${API_URL}/progress/reset`, {
    method: "DELETE",
  });

  if (!response.ok) throw new Error("Could not reset progress");
  return response.json();
}
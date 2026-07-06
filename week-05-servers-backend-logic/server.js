const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const correctAnswers = ["HTML", "CSS", "JavaScript"];

app.get("/message", function (req, res) {
  res.json({
    message: "Hello from the server!"
  });
});

app.post("/grade-quiz", function (req, res) {
  const answers = req.body.answers;

  if (!Array.isArray(answers) || answers.length !== correctAnswers.length) {
    return res.status(400).json({
      message: "Please answer every question before submitting."
    });
  }

  let score = 0;

  for (let index = 0; index < answers.length; index++) {
    if (answers[index] === correctAnswers[index]) {
      score = score + 1;
    }
  }

  const total = correctAnswers.length;
  const percentage = Math.round((score / total) * 100);

  let feedback = "";

  if (percentage === 100) {
    feedback = "Excellent work!";
  } else if (percentage >= 60) {
    feedback = "Good effort. Review one concept and try again.";
  } else {
    feedback = "Keep practicing. You can improve!";
  }

  res.json({
    score: score,
    total: total,
    percentage: percentage,
    message: feedback
  });
});

app.listen(PORT, function () {
  console.log(`Server is running on http://localhost:${PORT}`);
});

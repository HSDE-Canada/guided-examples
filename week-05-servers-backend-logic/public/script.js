const quizForm = document.querySelector("#quiz-form");
const answerOne = document.querySelector("#answer-one");
const answerTwo = document.querySelector("#answer-two");
const answerThree = document.querySelector("#answer-three");
const result = document.querySelector("#result");

async function gradeQuiz(event) {
  event.preventDefault();

  const selectedAnswers = [
    answerOne.value,
    answerTwo.value,
    answerThree.value
  ];

  const response = await fetch("/grade-quiz", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      answers: selectedAnswers
    })
  });

  const data = await response.json();

  if (!response.ok) {
    result.textContent = data.message;
    return;
  }

  result.textContent = `Score: ${data.score}/${data.total} (${data.percentage}%). ${data.message}`;
}

quizForm.addEventListener("submit", gradeQuiz);

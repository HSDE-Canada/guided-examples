const nameInput = document.querySelector("#name-input");
const greetButton = document.querySelector("#greet-button");
const greetingResult = document.querySelector("#greeting-result");

function greetUser() {
  const name = nameInput.value;

  if (name === "") {
    greetingResult.textContent = "Please enter your name first.";
  } else {
    greetingResult.textContent = "Hello, " + name + "!";
  }
}

greetButton.addEventListener("click", greetUser);

const interestInput = document.querySelector("#interest-input");
const recommendButton = document.querySelector("#recommend-button");
const recommendationResult = document.querySelector("#recommendation-result");

function recommendActivity() {
  const interest = interestInput.value.toLowerCase();

  if (interest === "science") {
    recommendationResult.textContent = "Try a volcano experiment.";
  } else if (interest === "technology") {
    recommendationResult.textContent = "Build a mini website.";
  } else if (interest === "arts") {
    recommendationResult.textContent = "Design a digital poster.";
  } else {
    recommendationResult.textContent = "Please type science, technology, or arts.";
  }
}

recommendButton.addEventListener("click", recommendActivity);

const scoreInput = document.querySelector("#score-input");
const scoreButton = document.querySelector("#score-button");
const scoreResult = document.querySelector("#score-result");

function giveScoreFeedback() {
  const score = Number(scoreInput.value);

  if (score >= 80) {
    scoreResult.textContent = "Great work!";
  } else if (score >= 50) {
    scoreResult.textContent = "Good effort. Keep practicing!";
  } else {
    scoreResult.textContent = "Keep going. You can improve with practice.";
  }
}

scoreButton.addEventListener("click", giveScoreFeedback);

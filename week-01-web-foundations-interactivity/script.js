const message = document.querySelector("#message");
const changeMessageButton = document.querySelector("#change-message-button");

changeMessageButton.addEventListener("click", function () {
  message.textContent = "The message has changed! JavaScript updated the page.";
});

const themeButton = document.querySelector("#theme-button");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark-theme");
});

const funFact = document.querySelector("#fun-fact");
const factButton = document.querySelector("#fact-button");

function showFunFact() {
  funFact.textContent = "The DOM lets JavaScript find and change HTML elements.";
}

factButton.addEventListener("click", showFunFact);
